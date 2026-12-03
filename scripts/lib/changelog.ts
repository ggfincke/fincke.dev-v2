// scripts/lib/changelog.ts
// strict CHANGELOG.md section reader & release tag preflight

// semver pieces: numbers carry no leading zeros & a prerelease identifier is
// never empty
const NUMBER = '(?:0|[1-9]\\d*)'
const PRERELEASE_ID = `(?:${NUMBER}|\\d*[A-Za-z-][0-9A-Za-z-]*)`

// stable `vX.Y.Z` or prerelease `vX.Y.Z-<id>`; nothing else may reach a
// release, build metadata (`+build`) included
const RELEASE_TAG_PATTERN = new RegExp(
  `^v(${NUMBER}\\.${NUMBER}\\.${NUMBER}(?:-${PRERELEASE_ID}(?:\\.${PRERELEASE_ID})*)?)$`
)

// CommonMark code fence line: up to 3 spaces, then 3+ backticks or tildes
const FENCE_PATTERN = /^ {0,3}(`{3,}|~{3,})(.*)$/

// ATX heading line; a section holding only these has no notes yet
const HEADING_PATTERN = /^ {0,3}#{1,6}(\s|$)/

// html comment, or one left open through the end of the text
const HTML_COMMENT_PATTERN = /<!--[\s\S]*?(-->|$)/g

export interface ReleasePreflightInput
{
  tag: string
  packageVersion: string
  changelog: string
}

// the version a release tag names: the tag w/o its leading `v`
export function parseReleaseTag(tag: string): string
{
  const match = RELEASE_TAG_PATTERN.exec(tag)
  if (!match)
  {
    throw new Error(
      `"${tag}" is not a release tag; expected vX.Y.Z or vX.Y.Z-<prerelease>`
    )
  }

  return match[1]
}

// flags every line of a fenced code block, delimiters included, so a `## `
// line in a code sample is never read as a heading
function markFencedLines(lines: string[]): boolean[]
{
  const fenced: boolean[] = []
  let openFence: string | undefined
  let openedAt = 0

  for (const [index, line] of lines.entries())
  {
    const match = FENCE_PATTERN.exec(line)
    const marker = match?.[1] ?? ''
    const rest = match?.[2] ?? ''

    if (openFence === undefined)
    {
      // a backtick fence can't carry a backtick in its info string
      if (marker && !(marker.startsWith('`') && rest.includes('`')))
      {
        openFence = marker
        openedAt = index
      }
      fenced.push(openFence !== undefined)
      continue
    }

    // closes on the same character, at least as long, w/ nothing after it
    if (
      marker.startsWith(openFence[0]) &&
      marker.length >= openFence.length &&
      rest.trim() === ''
    )
    {
      openFence = undefined
    }
    fenced.push(true)
  }

  // an open fence would otherwise swallow every later section into the notes
  if (openFence !== undefined)
  {
    throw new Error(
      `CHANGELOG.md has an unclosed code fence opened on line ${openedAt + 1}`
    )
  }

  return fenced
}

// real notes have a line that is more than a heading or an html comment
function hasNoteContent(body: string): boolean
{
  return body
    .replace(HTML_COMMENT_PATTERN, '')
    .split('\n')
    .some((line) => line.trim() !== '' && !HEADING_PATTERN.test(line))
}

// * body of the one `## [<version>]` section, trimmed
// headings are compared as plain text at the start of a line, so `.` is
// literal & a version mentioned in prose can't stand in for a section
export function readChangelogSection(
  changelog: string,
  version: string
): string
{
  const heading = `## [${version}]`
  const lines = changelog.split(/\r?\n/)
  const fenced = markFencedLines(lines)
  const starts = lines.flatMap((line, index) =>
    !fenced[index] && (line === heading || line.startsWith(`${heading} `))
      ? [index]
      : []
  )

  if (starts.length !== 1)
  {
    throw new Error(
      `CHANGELOG.md needs exactly one "${heading}" section (found ${starts.length})`
    )
  }

  const bodyStart = starts[0] + 1
  const nextHeading = lines.findIndex(
    (line, index) =>
      index >= bodyStart && !fenced[index] && line.startsWith('## ')
  )
  const body = lines
    .slice(bodyStart, nextHeading === -1 ? undefined : nextHeading)
    .join('\n')
    .trim()

  if (!hasNoteContent(body))
  {
    throw new Error(`CHANGELOG.md section "${heading}" has no notes`)
  }

  return body
}

// tag syntax, tag vs manifest version, & usable notes; throws on the first miss
export function runReleasePreflight({
  tag,
  packageVersion,
  changelog,
}: ReleasePreflightInput): { notes: string }
{
  const version = parseReleaseTag(tag)
  if (version !== packageVersion)
  {
    throw new Error(
      `tag ${tag} does not match package.json version ${packageVersion}`
    )
  }

  return { notes: readChangelogSection(changelog, version) }
}
