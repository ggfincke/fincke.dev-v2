# tests/test_analytics_report.py
# checks that the analytics export never drops a saved row or hides a failure

import contextlib
import io
import json
import sys
import tempfile
import unittest
from datetime import UTC, datetime
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))

import analytics_report as report

NOW = datetime(2026, 12, 21, 10, tzinfo=UTC)
MONTHS = ("2026-09", "2026-10", "2026-11", "2026-12")


class FixedClock(datetime):
    @classmethod
    def now(cls, tz=None):
        return NOW


def row(day: str, blobs: int = 20, weight: int = 1) -> report.RawRow:
    empty = {f"blob{index}": "" for index in range(1, blobs + 1)}
    event = {"blob1": "/", "blob5": "page_view", "blob10": day}
    event["_sample_interval"] = weight
    return {"timestamp": f"{day} 10:00:00", **empty, **event}


def as_lines(rows: list[report.RawRow]) -> bytes:
    return "".join(json.dumps(row) + "\n" for row in rows).encode()


class ExportTest(unittest.TestCase):
    def setUp(self) -> None:
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.folder = Path(temp.name)
        # month -> the api's answer; a month that is not listed has no rows
        self.answers: dict[str, bytes | Exception] = {}
        # * no real credentials, export folder, clock or network in any test
        credentials = {"CLOUDFLARE_ACCOUNT_ID": "acct", "CLOUDFLARE_API_TOKEN": "token"}
        for patch in (
            mock.patch.dict("os.environ", credentials),
            mock.patch.object(report, "CREDENTIALS_FILE", self.folder / "missing"),
            mock.patch.object(report, "DEFAULT_EXPORT_DIR", self.folder),
            mock.patch.object(report, "datetime", FixedClock),
            mock.patch.object(report, "api_request", self.answer),
        ):
            patch.start()
            self.addCleanup(patch.stop)

    def answer(self, creds, url, body=None, content_type="") -> bytes:
        if not url.endswith("/analytics_engine/sql"):
            raise report.ReportError("offline")
        month = body.decode().split("toDateTime('")[1][:7]
        answer = self.answers.get(month, b"")
        if isinstance(answer, Exception):
            raise answer
        return answer

    def run_script(self, command: str) -> tuple[int, str]:
        output = io.StringIO()
        with (
            mock.patch.object(sys, "argv", ["analytics_report.py", command]),
            contextlib.redirect_stdout(output),
            contextlib.redirect_stderr(output),
        ):
            return report.main(), output.getvalue()

    def path(self, month: str) -> Path:
        return self.folder / f"page-views-{month}.jsonl"

    def saved_days(self, month: str) -> list[str]:
        lines = self.path(month).read_text().splitlines()
        return [json.loads(line)["blob10"] for line in lines]

    def test_keeps_a_saved_event_that_an_equally_long_answer_lacks(self) -> None:
        # 88 days old, so still inside the shortest retention
        self.path("2026-09").write_bytes(
            as_lines([row("2026-09-24"), row("2026-09-25")])
        )
        self.answers["2026-09"] = as_lines([row("2026-09-25"), row("2026-09-26")])

        code, _ = self.run_script("export")

        self.assertEqual(code, 1)
        self.assertEqual(
            self.saved_days("2026-09"), ["2026-09-24", "2026-09-25", "2026-09-26"]
        )

    def test_keeps_true_duplicates_w_o_adding_any(self) -> None:
        twice = [row("2026-12-01"), row("2026-12-01")]
        self.path("2026-12").write_bytes(as_lines(twice))
        for answer in (twice[:1], twice):
            self.answers["2026-12"] = as_lines([*answer, row("2026-12-02")])
            self.run_script("export")
            self.assertEqual(
                self.saved_days("2026-12"), ["2026-12-01", "2026-12-01", "2026-12-02"]
            )

    def test_keeps_expired_rows_saved_before_a_column_was_added(self) -> None:
        saved = [row(day, blobs=12) for day in ("2026-09-22", "2026-09-24")]
        self.path("2026-09").write_bytes(as_lines(saved))
        self.answers["2026-09"] = as_lines([row("2026-09-24"), row("2026-09-30")])

        code, _ = self.run_script("export")

        self.assertEqual(code, 0)
        self.assertEqual(
            self.saved_days("2026-09"), ["2026-09-22", "2026-09-24", "2026-09-30"]
        )

    def test_sets_a_broken_file_aside_and_recovers_on_the_next_run(self) -> None:
        # the good row has expired, so this file holds the only copy
        damaged = as_lines([row("2026-09-01")]) + b'{"timestamp": "2026-09-0\n'
        self.path("2026-09").write_bytes(damaged)
        self.answers["2026-09"] = as_lines([row("2026-09-30")])

        codes = [self.run_script("export")[0] for _ in range(2)]

        self.assertEqual(codes, [1, 0])
        self.assertEqual(self.saved_days("2026-09"), ["2026-09-01", "2026-09-30"])
        exports = set(self.folder.glob("page-views-*"))
        self.assertEqual(exports, {self.path(month) for month in MONTHS})
        copies = [path.read_bytes() for path in self.folder.glob("broken-*")]
        self.assertEqual(copies, [damaged])

    def test_one_failing_month_is_reported_until_it_works_again(self) -> None:
        marker = self.folder / report.FULL_EXPORT_MARKER
        marker.write_text("2026-12-01 10:00:00 UTC\n")
        self.answers["2026-10"] = report.ReportError("HTTP 500")
        self.answers["2026-12"] = as_lines([row("2026-12-01")])

        self.assertEqual(self.run_script("export")[0], 1)
        self.assertEqual(self.saved_days("2026-12"), ["2026-12-01"])
        self.assertIn("WARNING", self.run_script("report")[1])

        del self.answers["2026-10"]
        self.assertEqual(self.run_script("export")[0], 0)
        self.assertNotIn("WARNING", self.run_script("report")[1])

    def test_a_sampled_or_broken_answer_never_replaces_a_file(self) -> None:
        saved = as_lines([row("2026-12-01")])
        self.path("2026-12").write_bytes(saved)
        error = b'{"success": false, "errors": [{"message": "Pittsburgh"}]}\n'
        sampled = as_lines([row("2026-12-02", weight=10)])
        for body in (sampled, error, saved + error, b"null\n", b'["Pittsburgh"]\n'):
            with self.subTest(body=body):
                self.answers["2026-12"] = body
                code, output = self.run_script("export")
                self.assertEqual(code, 1)
                self.assertEqual(self.path("2026-12").read_bytes(), saved)
                self.assertNotIn("Pittsburgh", output)


if __name__ == "__main__":
    unittest.main()
