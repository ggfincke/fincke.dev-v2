// scripts/check-changelog.ts
// version hook gate: the bumped package version must be releasable & have notes

import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { parseReleaseTag, readChangelogSection } from '~/scripts/lib/changelog'
import { parsePackageVersion } from '~/scripts/lib/packageVersion'
import { REPO_ROOT } from '~/scripts/lib/paths'

const PACKAGE_JSON = join(REPO_ROOT, 'package.json')

// runs as the Bun "version" lifecycle hook, after package.json is bumped &
// before the commit & tag are created
const manifest = readFileSync(PACKAGE_JSON, 'utf8')
const version = parsePackageVersion(manifest)

// puts the committed version back so a failed bump leaves nothing to undo;
// only that field is rewritten, so other uncommitted manifest edits survive
function restoreCommittedVersion(): string
{
  const committedManifest = execFileSync('git', ['show', 'HEAD:package.json'], {
    cwd: REPO_ROOT,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  })
  const committed = parsePackageVersion(committedManifest)
  const bumpedField = `"version": "${version}"`
  if (!manifest.includes(bumpedField))
  {
    throw new Error('bumped version field not found in package.json')
  }

  writeFileSync(
    PACKAGE_JSON,
    manifest.replace(bumpedField, `"version": "${committed}"`)
  )
  return committed
}

// reports why the bump was refused & undoes it, so the next run starts clean
function refuseBump(error: unknown, hint?: string): never
{
  const reason = error instanceof Error ? error.message : String(error)
  let restored: string
  try
  {
    restored = `package.json is back at ${restoreCommittedVersion()}.`
  }
  catch
  {
    restored = 'Could not restore package.json; set its version back by hand.'
  }

  console.error(
    [`\n  ${reason}`, restored, ...(hint ? [hint] : [])].join('\n  ') + '\n'
  )
  process.exit(1)
}

// same tag grammar the release workflow enforces, so a version CI would
// reject (leading zeros, `+build`) stops before a commit & tag exist
try
{
  parseReleaseTag(`v${version}`)
}
catch (error)
{
  refuseBump(error)
}

try
{
  readChangelogSection(
    readFileSync(join(REPO_ROOT, 'CHANGELOG.md'), 'utf8'),
    version
  )
}
catch (error)
{
  refuseBump(
    error,
    `Add a "## [${version}]" section with notes to CHANGELOG.md, then run bun pm version again with --no-git-tag-version.`
  )
}

console.log(`  Changelog entry found for v${version}`)
