# scripts/analytics_report.py
# prints a report of first-party analytics & exports raw rows past retention

# /// script
# requires-python = ">=3.14"
# dependencies = []
# ///

import argparse
import fcntl
import itertools
import json
import os
import sys
import tempfile
import urllib.error
import urllib.request
from collections import Counter, defaultdict
from collections.abc import Callable, Iterator
from contextlib import contextmanager
from dataclasses import dataclass, field
from datetime import UTC, datetime, timedelta
from pathlib import Path
from string import Template
from typing import Any, Self

API_ROOT = "https://api.cloudflare.com/client/v4"
DATASET = "fincke_page_views"
ZONE_NAME = "fincke.dev"
CREDENTIALS_FILE = Path("~/.config/cloudflare/credentials").expanduser()
DEFAULT_EXPORT_DIR = Path("~/.local/share/fincke-dev-analytics").expanduser()

# stored layout in blob order, blob1 to blob12 (see Analytics in docs/architecture.md)
BLOB_FIELDS = (
    "path",
    "country",
    "region",
    "city",
    "event",
    "project",
    "destination",
    "source",
    "device",
    "visit",
    "network",
    "flag",
)
# all 20 dataset blobs, so a field the site adds later is exported from day one
COLUMNS = (
    "timestamp",
    *(f"blob{index}" for index in range(1, 21)),
    "_sample_interval",
)
# * what makes two rows the same event. the sampling weight stays out, since it can
# differ between answers
EVENT_COLUMNS = COLUMNS[:-1]

# rows w/o a visit id: same place, device & source within this gap is one visit
VISIT_GAP = timedelta(minutes=30)

# analytics engine keeps three months, which is 89 to 92 days by the calendar
RETENTION_MIN = timedelta(days=89)
RETENTION_MAX_DAYS = 92
# free plan limit from the graphql settings node (notOlderThan): zone http requests
# reach back 31 days; one day of margin
ZONE_MAX_DAYS = 30
# one alias per day since wide windows come back coarsely sampled; graphql
# refuses a request w/ too many aliases (50 worked, 60 did not)
GRAPHQL_BATCH = 30

# three months of retention can span four calendar months
EXPORT_MONTHS = 4
# holds the utc time of the last export that saved every month w/o a problem
FULL_EXPORT_MARKER = "last-full-export"
MARKER_FORMAT = "%Y-%m-%d %H:%M:%S UTC"
# two weekly runs missed; unsaved rows only start to expire after about twelve
EXPORT_STALE_AFTER = timedelta(days=14)

# labels only, never filters: lowercase substrings of blob11. the big clouds also
# carry corporate office traffic, where real recruiters browse from. vultr's network
# is registered to the constant company; akamai also carries icloud private relay
HOSTING_NETWORKS = (
    "digitalocean",
    "linode",
    "ovh",
    "hetzner",
    "vultr",
    "choopa",
    "constant company",
    "contabo",
    "leaseweb",
    "m247",
    "datacamp",
    "scaleway",
    "alibaba",
    "tencent",
)
CLOUD_OR_CORPORATE_NETWORKS = (
    "amazon",
    "google llc",
    "google cloud",
    "microsoft",
    "oracle",
)

PDF_NODE = Template(
    'httpRequestsAdaptiveGroups(limit: 1000, filter: {datetime_geq: "$start", '
    'datetime_lt: "$end", clientRequestPath_like: "/documents/%"}) '
    "{ count dimensions { clientRequestPath edgeResponseStatus } }"
)
RUM_NODE = Template(
    'rumPageloadEventsAdaptiveGroups(limit: 1000, filter: {datetime_geq: "$start", '
    f'datetime_lt: "$end", requestHost: "{ZONE_NAME}"}}) '
    "{ count sum { visits } }"
)

type RawRow = dict[str, str | int]


class ReportError(Exception):
    """A failure worth one readable line instead of a traceback."""


@dataclass(frozen=True)
class Credentials:
    """Cloudflare account id & read-only token, kept out of repr and output."""

    account_id: str = field(repr=False)
    api_token: str = field(repr=False)

    def scrub(self, text: str) -> str:
        """Hide the token and account id in text that is about to be printed."""
        return text.replace(self.api_token, "<token>").replace(
            self.account_id, "<account>"
        )


@dataclass(frozen=True)
class Row:
    """One stored data point w/ its blobs named by meaning, in BLOB_FIELDS order."""

    timestamp: datetime
    weight: int
    path: str
    country: str
    region: str
    city: str
    event: str
    project: str
    destination: str
    source: str
    device: str
    visit: str
    network: str
    flag: str

    @classmethod
    def from_raw(cls, raw: RawRow) -> Self:
        blobs = {
            name: str(raw.get(f"blob{index}", ""))
            for index, name in enumerate(BLOB_FIELDS, start=1)
        }
        return cls(
            timestamp=datetime.strptime(
                str(raw["timestamp"]), "%Y-%m-%d %H:%M:%S"
            ).replace(tzinfo=UTC),
            weight=int(raw["_sample_interval"]),
            **blobs,
        )


@dataclass
class Tally:
    """Page views & the distinct visits behind them for one report line."""

    views: int = 0
    visits: set[str] = field(default_factory=set)


@dataclass(frozen=True)
class GraphqlScope:
    """The viewer collection a graphql node lives under and the tag that picks it."""

    # `zones` or `accounts`
    collection: str
    # `zoneTag` or `accountTag`
    tag_key: str
    tag: str


def load_credentials() -> Credentials:
    keys = ("CLOUDFLARE_ACCOUNT_ID", "CLOUDFLARE_API_TOKEN")
    from_file: dict[str, str] = {}
    if CREDENTIALS_FILE.is_file():
        for line in CREDENTIALS_FILE.read_text().splitlines():
            key, separator, value = line.partition("=")
            if separator:
                from_file[key.strip()] = value.strip().strip("\"'")
    # w/o whitespace: http.client quotes a value w/ a line break in its error
    values = {
        key: "".join((os.environ.get(key) or from_file.get(key, "")).split())
        for key in keys
    }
    missing = [key for key in keys if not values[key]]
    if missing:
        raise ReportError(
            f"missing {', '.join(missing)}; set it in the environment "
            f"or in {CREDENTIALS_FILE}"
        )
    return Credentials(*(values[key] for key in keys))


def api_request(
    creds: Credentials,
    url: str,
    body: bytes | None = None,
    content_type: str = "application/json",
) -> bytes:
    request = urllib.request.Request(
        url,
        data=body,
        headers={
            "Authorization": f"Bearer {creds.api_token}",
            "Content-Type": content_type,
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=60) as response:
            return response.read()
    except urllib.error.HTTPError as error:
        # scrub before the cut, which could leave half a token that no longer matches
        detail = creds.scrub(error.read().decode(errors="replace").strip())[:500]
        raise ReportError(f"HTTP {error.code}: {detail}") from None
    except (urllib.error.URLError, TimeoutError) as error:
        reason = getattr(error, "reason", error)
        raise ReportError(creds.scrub(f"request failed: {reason}")) from None


def parse_rows(content: bytes) -> tuple[list[RawRow], int]:
    """Stored rows from json lines, and how many lines were anything else."""
    rows: list[RawRow] = []
    broken = 0
    # split as bytes: str.splitlines() also cuts at separators inside json strings
    for line in content.splitlines():
        if not line.strip():
            continue
        try:
            raw = json.loads(line)
            Row.from_raw(raw)
            json.dumps(raw, ensure_ascii=False).encode()
        # not json, not an object, w/o a usable timestamp & weight, or can't be saved
        except (
            ArithmeticError,
            AttributeError,
            KeyError,
            RecursionError,
            TypeError,
            ValueError,
        ):
            broken += 1
        else:
            rows.append(raw)
    return rows, broken


def fetch_rows(creds: Credentials, start: datetime, end: datetime) -> list[RawRow]:
    """Every stored row from start up to end, all columns, oldest first."""
    sql = (
        f"SELECT {', '.join(COLUMNS)} FROM {DATASET} "
        f"WHERE timestamp >= toDateTime('{start:%Y-%m-%d %H:%M:%S}') "
        f"AND timestamp < toDateTime('{end:%Y-%m-%d %H:%M:%S}') "
        "ORDER BY timestamp FORMAT JSONEachRow"
    )
    url = f"{API_ROOT}/accounts/{creds.account_id}/analytics_engine/sql"
    rows, broken = parse_rows(api_request(creds, url, sql.encode(), "text/plain"))
    # ! counts only, since the lines themselves can hold visitor data
    if broken:
        raise ReportError(f"{broken} line(s) of the answer are not stored rows")
    return rows


def graphql(
    creds: Credentials, query: str, variables: dict[str, str]
) -> dict[str, Any]:
    body = json.dumps({"query": query, "variables": variables}).encode()
    reply = json.loads(api_request(creds, f"{API_ROOT}/graphql", body))
    if reply.get("errors"):
        messages = "; ".join(
            str(error.get("message", error)) for error in reply["errors"]
        )
        raise ReportError(creds.scrub(messages))
    return reply["data"]


def day_windows(end: datetime, days: int) -> list[tuple[datetime, datetime]]:
    return [
        (end - timedelta(days=index + 1), end - timedelta(days=index))
        for index in range(days)
    ]


def daily_graphql(
    creds: Credentials,
    scope: GraphqlScope,
    node: Template,
    windows: list[tuple[datetime, datetime]],
) -> list[dict[str, Any]]:
    """Run node once per day window, batched as aliases, and return every group."""
    groups: list[dict[str, Any]] = []
    for offset in range(0, len(windows), GRAPHQL_BATCH):
        aliases = " ".join(
            f"day{offset + index}: "
            + node.substitute(
                start=f"{start:%Y-%m-%dT%H:%M:%SZ}", end=f"{end:%Y-%m-%dT%H:%M:%SZ}"
            )
            for index, (start, end) in enumerate(
                windows[offset : offset + GRAPHQL_BATCH]
            )
        )
        query = (
            f"query($tag: String!) {{ viewer {{ {scope.collection}"
            f"(filter: {{{scope.tag_key}: $tag}}) {{ {aliases} }} }} }}"
        )
        data = graphql(creds, query, {"tag": scope.tag})
        for day_groups in data["viewer"][scope.collection][0].values():
            groups.extend(day_groups)
    return groups


def lookup_zone_id(creds: Credentials) -> str:
    reply = json.loads(api_request(creds, f"{API_ROOT}/zones?name={ZONE_NAME}"))
    zones = reply.get("result") or []
    if not zones:
        raise ReportError(f"zone {ZONE_NAME} is not visible to this token")
    return zones[0]["id"]


def assign_visits(views: list[Row]) -> list[tuple[Row, str]]:
    """Pair each page view w/ a visit key: exact from blob10, else estimated."""
    paired: list[tuple[Row, str]] = []
    # place, device & source -> (visit key, time of its latest view)
    open_visits: dict[tuple[str, ...], tuple[str, datetime]] = {}
    for row in sorted(views, key=lambda view: view.timestamp):
        if row.visit:
            paired.append((row, f"id:{row.visit}"))
            continue
        group = (row.country, row.region, row.city, row.device, row.source)
        current = open_visits.get(group)
        if current is None or row.timestamp - current[1] > VISIT_GAP:
            key = f"estimated:{group}:{row.timestamp.isoformat()}"
        else:
            key = current[0]
        open_visits[group] = (key, row.timestamp)
        paired.append((row, key))
    return paired


def tally(
    paired: list[tuple[Row, str]], label: Callable[[Row], str]
) -> dict[str, Tally]:
    groups: defaultdict[str, Tally] = defaultdict(Tally)
    for row, visit in paired:
        group = groups[label(row)]
        group.views += row.weight
        group.visits.add(visit)
    return groups


def printable(text: str) -> str:
    """Replace control characters, since outsiders pick some of these strings."""
    return "".join(char if char.isprintable() else "?" for char in text)


def recorded(value: str) -> str:
    return printable(value) or "(not recorded)"


def location_label(row: Row) -> str:
    parts = (row.city, row.region, row.country)
    return ", ".join(part for part in parts if part) or "(unknown)"


def network_label(row: Row) -> str:
    name = row.network.lower()
    if any(marker in name for marker in HOSTING_NETWORKS):
        return f"{printable(row.network)} [hosting]"
    if any(marker in name for marker in CLOUD_OR_CORPORATE_NETWORKS):
        return f"{printable(row.network)} [cloud or corporate]"
    return recorded(row.network)


def click_label(row: Row) -> str:
    if row.event == "project_click":
        return f"project_click {recorded(row.project)} -> {recorded(row.destination)}"
    if row.event == "contact_click":
        return f"contact_click {recorded(row.destination)}"
    return row.event


def print_tallies(title: str, groups: dict[str, Tally]) -> None:
    print(f"\n{title}")
    if not groups:
        print("  (none)")
        return
    width = max(len(label) for label in groups)
    ranked = sorted(groups.items(), key=lambda item: (-item[1].views, item[0]))
    for label, group in ranked:
        print(
            f"  {label:<{width}}  {group.views:>5} views  {len(group.visits):>4} visits"
        )


def print_totals(paired: list[tuple[Row, str]]) -> None:
    visits = {visit for _, visit in paired}
    exact = sum(1 for visit in visits if visit.startswith("id:"))
    print("\nTotals")
    print(f"  page views  {sum(row.weight for row, _ in paired):>5}")
    print(
        f"  visits      {len(visits):>5}  ({exact} exact from visit ids, "
        f"{len(visits) - exact} estimated)"
    )
    print(
        "  estimated = views w/o a visit id from the same city, device and "
        f"source, at most {VISIT_GAP.seconds // 60} min apart"
    )


def print_suspect(rows: list[Row]) -> None:
    print("\nSuspect rows (blob12 = suspect, not a browser user agent)")
    print("  counted only here, never in the totals or breakdowns")
    if not rows:
        print("  (none)")
        return
    by_event: Counter[str] = Counter()
    by_network: Counter[str] = Counter()
    for row in rows:
        by_event[row.event] += row.weight
        by_network[network_label(row)] += row.weight
    print("  " + ", ".join(f"{event} {count}" for event, count in by_event.items()))
    width = max(len(label) for label in by_network)
    for label, count in by_network.most_common():
        print(f"  {label:<{width}}  {count:>5}")


def origin_label(view: Row) -> str:
    return f"{location_label(view)} via {recorded(view.source)}"


def click_origins(rows: list[Row]) -> list[tuple[Row, str]]:
    """Pair each click w/ the page view that brought its visitor in."""
    # timestamps are whole seconds, so a tie puts the page view first
    ordered = sorted(rows, key=lambda row: (row.timestamp, row.event != "page_view"))
    # visit id -> its latest landing so far
    origins: dict[str, str] = {}
    last_seen: dict[str, datetime] = {}
    credited: list[tuple[Row, str]] = []
    for row in ordered:
        idle = row.timestamp - last_seen.get(row.visit, row.timestamp)
        last_seen[row.visit] = row.timestamp
        if row.event != "page_view":
            credited.append((row, origins.get(row.visit, "origin unknown")))
        # a tab keeps its id for days, so a page view after an idle gap is a new
        # landing. w/o the gap it can be a reload, which drops the utm tag
        elif row.visit and (
            row.visit not in origins or (row.source != "internal" and idle > VISIT_GAP)
        ):
            origins[row.visit] = origin_label(row)
    return credited


def print_clicks(rows: list[Row]) -> None:
    groups: defaultdict[str, Counter[str]] = defaultdict(Counter)
    for row, origin in click_origins(rows):
        groups[click_label(row)][origin] += row.weight
    print("\nClicks (origin = location and source of the visit's latest landing)")
    if not groups:
        print("  (none)")
        return
    width = max(len(label) for label in groups)
    for label, by_origin in sorted(groups.items()):
        detail = "; ".join(f"{origin} x{n}" for origin, n in by_origin.most_common())
        print(f"  {label:<{width}}  {by_origin.total():>5}  {detail}")


def window_text(covered: int, requested: int, limit_note: str) -> str:
    if covered >= requested:
        return f"last {covered} days"
    return f"last {covered} days only, not {requested}: {limit_note}"


def print_pdf_requests(creds: Credentials, end: datetime, days: int) -> None:
    covered = min(days, ZONE_MAX_DAYS)
    note = "free plan zone analytics reach back 31 days"
    print(f"\nPDF requests under /documents/ ({window_text(covered, days, note)})")
    print("  zone analytics: every request incl. bots and blocked ones, sampled")
    scope = GraphqlScope("zones", "zoneTag", lookup_zone_id(creds))
    by_path: defaultdict[str, Counter[int]] = defaultdict(Counter)
    for group in daily_graphql(creds, scope, PDF_NODE, day_windows(end, covered)):
        dimensions = group["dimensions"]
        path = printable(dimensions["clientRequestPath"])
        by_path[path][dimensions["edgeResponseStatus"]] += group["count"]
    if not by_path:
        print("  (none)")
        return
    width = max(len(path) for path in by_path)
    for path, statuses in sorted(by_path.items(), key=lambda item: -item[1].total()):
        detail = ", ".join(f"{code}: {n}" for code, n in sorted(statuses.items()))
        print(f"  {path:<{width}}  {statuses.total():>5}  (status {detail})")


def print_cross_check(
    creds: Credentials, end: datetime, days: int, own: tuple[int, int]
) -> None:
    # web analytics reach back further, but this script has no older rows to compare
    covered = min(days, RETENTION_MAX_DAYS)
    note = "analytics engine keeps about 3 months"
    print(f"\nCross-check ({window_text(covered, days, note)})")
    scope = GraphqlScope("accounts", "accountTag", creds.account_id)
    groups = daily_graphql(creds, scope, RUM_NODE, day_windows(end, covered))
    loads = sum(group["count"] for group in groups)
    visits = sum(group["sum"]["visits"] for group in groups)
    web_label = f"web analytics, {ZONE_NAME}"
    width = len(web_label)
    print(f"  {web_label}  {loads:>5} page loads  {visits:>4} visits (sampled)")
    print(f"  {'this script':<{width}}  {own[0]:>5} page views  {own[1]:>4} visits")


def describe(creds: Credentials, error: Exception) -> str:
    name = "" if isinstance(error, ReportError) else f"{type(error).__name__}: "
    return creds.scrub(f"{name}{error}")


def run_section(creds: Credentials, action: Callable[[], None]) -> None:
    """Run one api-backed section so its failure costs one line, not the report."""
    try:
        action()
    except Exception as error:
        print(f"  unavailable: {describe(creds, error)}")


def warn_if_export_is_stale(directory: Path, now: datetime) -> None:
    # no folder means this machine never exports, so there is nothing to warn about
    if not directory.is_dir():
        return
    try:
        marker = (directory / FULL_EXPORT_MARKER).read_text().strip()
        last = datetime.strptime(marker, MARKER_FORMAT).replace(tzinfo=UTC)
    except (OSError, ValueError):
        print(f"WARNING: no full export recorded in {directory}")
        return
    # abs, so a marker written under a wrong clock can't hide a problem for long
    if abs(now - last) > EXPORT_STALE_AFTER:
        print(f"WARNING: last full export was {last:%Y-%m-%d}, in {directory}")


def run_report(creds: Credentials, days: int) -> None:
    end = datetime.now(UTC).replace(microsecond=0)
    start = end - timedelta(days=days)
    rows = [Row.from_raw(raw) for raw in fetch_rows(creds, start, end)]
    suspect = [row for row in rows if row.flag == "suspect"]
    kept = [row for row in rows if row.flag != "suspect"]
    paired = assign_visits([row for row in kept if row.event == "page_view"])

    span = f"{start:%Y-%m-%d %H:%M} to {end:%Y-%m-%d %H:%M} UTC"
    print(f"{ZONE_NAME} analytics, last {days} days ({span})")
    print("views add up _sample_interval; suspect rows only count under Suspect")
    if rows:
        print(
            f"first stored row in this window: {rows[0].timestamp:%Y-%m-%d %H:%M} UTC"
        )
    warn_if_export_is_stale(DEFAULT_EXPORT_DIR, end)
    if days > RETENTION_MAX_DAYS:
        print("analytics engine keeps about 3 months; older days live only in exports")
    print_totals(paired)
    print_tallies("By location", tally(paired, location_label))
    print_tallies("By source", tally(paired, lambda row: recorded(row.source)))
    print_tallies("By device", tally(paired, lambda row: recorded(row.device)))
    print_tallies("By network", tally(paired, network_label))
    print_suspect(suspect)
    print_clicks(kept)
    run_section(creds, lambda: print_pdf_requests(creds, end, days))
    own = (sum(row.weight for row, _ in paired), len({visit for _, visit in paired}))
    run_section(creds, lambda: print_cross_check(creds, end, days, own))


def month_bounds(now: datetime, months_back: int) -> tuple[datetime, datetime]:
    index = now.year * 12 + now.month - 1 - months_back
    start = datetime(index // 12, index % 12 + 1, 1, tzinfo=UTC)
    end = datetime((index + 1) // 12, (index + 1) % 12 + 1, 1, tzinfo=UTC)
    return start, end


def write_atomically(path: Path, content: bytes) -> None:
    """Write content to a temp file, then rename it over path."""
    handle_fd, temp_name = tempfile.mkstemp(
        dir=path.parent, prefix=f".{path.name}.", suffix=".tmp"
    )
    temp = Path(temp_name)
    try:
        with os.fdopen(handle_fd, "wb") as handle:
            handle.write(content)
            handle.flush()
            os.fsync(handle.fileno())
        temp.replace(path)
    except BaseException:
        temp.unlink(missing_ok=True)
        raise


def set_aside(directory: Path, month: str, content: bytes) -> Path:
    """Copy a damaged file to a new name that no export glob matches."""
    names = (directory / f"broken-{month}.{index}.keep" for index in itertools.count(1))
    copy = next(path for path in names if not path.exists())
    write_atomically(copy, content)
    return copy


def rows_missing_from(answer: list[RawRow], saved: list[RawRow]) -> list[RawRow]:
    """Saved rows the answer lacks, matched one for one so real duplicates count."""

    def event(row: RawRow) -> tuple[str, ...]:
        # an older file lacks the newer columns, which come back empty for its rows
        return tuple(str(row.get(column) or "") for column in EVENT_COLUMNS)

    lacking = Counter(map(event, saved)) - Counter(map(event, answer))
    missing: list[RawRow] = []
    for row in saved:
        if lacking[event(row)] > 0:
            lacking[event(row)] -= 1
            missing.append(row)
    return missing


def export_month(
    creds: Credentials,
    directory: Path,
    bounds: tuple[datetime, datetime],
    now: datetime,
) -> None:
    """Save the api's answer for one month plus every saved row it lacks."""
    start, end = bounds
    month = f"{start:%Y-%m}"
    path = directory / f"page-views-{month}.jsonl"
    answer = fetch_rows(creds, start, end)
    try:
        content = path.read_bytes()
    except FileNotFoundError:
        content = b""
    saved, broken = parse_rows(content)
    missing = rows_missing_from(answer, saved)
    still_stored = f"{now - RETENTION_MIN:%Y-%m-%d %H:%M:%S}"
    unexpired = sum(str(row["timestamp"]) >= still_stored for row in missing)
    # a sampled row stands for several events, so next to saved ones it counts twice
    if unexpired and any(int(row["_sample_interval"]) > 1 for row in answer):
        raise ReportError(
            f"sampled answer lacks {unexpired} unexpired row(s), file left alone"
        )
    problems: list[str] = []
    if broken:
        copy = set_aside(directory, month, content)
        problems.append(
            f"{broken} broken line(s) dropped, original kept as {copy.name}"
        )
    # * the file can hold the only copy of an expired row, so every saved row stays
    rows = sorted(missing + answer, key=lambda row: str(row["timestamp"]))
    lines = (json.dumps(row, ensure_ascii=False) + "\n" for row in rows)
    write_atomically(path, "".join(lines).encode())
    print(f"saved    {path} ({len(rows)} rows, {len(saved)} before)")
    if unexpired:
        problems.append(f"kept {unexpired} unexpired row(s) that the answer lacks")
    if problems:
        raise ReportError(f"file saved, but {'; '.join(problems)}")


@contextmanager
def only_run_in(directory: Path) -> Iterator[None]:
    """Wait for other runs, since the slower of two could undo the other's rows."""
    handle = os.open(directory, os.O_RDONLY)
    try:
        fcntl.flock(handle, fcntl.LOCK_EX)
        yield
    finally:
        os.close(handle)


def run_export(creds: Credentials, directory: Path) -> None:
    """Export every month that can still hold rows, whatever happens to the others."""
    directory = directory.expanduser()
    directory.mkdir(parents=True, exist_ok=True)
    with only_run_in(directory):
        now = datetime.now(UTC)
        failed = 0
        for months_back in reversed(range(EXPORT_MONTHS)):
            bounds = month_bounds(now, months_back)
            try:
                export_month(creds, directory, bounds, now)
            except Exception as error:
                failed += 1
                problem = describe(creds, error)
                print(f"problem  {bounds[0]:%Y-%m}: {problem}", file=sys.stderr)
        if failed:
            raise ReportError(f"{failed} of {EXPORT_MONTHS} months had a problem")
        write_atomically(
            directory / FULL_EXPORT_MARKER, f"{now:{MARKER_FORMAT}}\n".encode()
        )


def positive_int(text: str) -> int:
    value = int(text)
    if value < 1:
        raise argparse.ArgumentTypeError("must be at least 1")
    return value


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description=f"Report on or export the {DATASET} analytics engine dataset."
    )
    commands = parser.add_subparsers(dest="command")
    report = commands.add_parser("report", help="print a report (the default)")
    report.add_argument("--days", type=positive_int, default=30)
    export = commands.add_parser("export", help="save raw rows, one file per month")
    export.add_argument("--dir", type=Path, default=DEFAULT_EXPORT_DIR)
    args = parser.parse_args()
    if args.command is None:
        args.command, args.days = "report", 30
    return args


def main() -> int:
    args = parse_args()
    try:
        creds = load_credentials()
    except ReportError as error:
        print(f"error: {error}", file=sys.stderr)
        return 1
    try:
        if args.command == "export":
            run_export(creds, args.dir)
        else:
            run_report(creds, args.days)
    except Exception as error:
        print(f"error: {describe(creds, error)}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
