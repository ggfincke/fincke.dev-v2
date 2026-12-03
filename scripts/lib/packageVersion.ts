// scripts/lib/packageVersion.ts
// reads the version field of a package.json manifest

import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// version field of a manifest already held as text
export function parsePackageVersion(manifest: string): string
{
  return (JSON.parse(manifest) as { version: string }).version
}

// version field of the package.json in `root`
export function readPackageVersion(root: string): string
{
  return parsePackageVersion(readFileSync(join(root, 'package.json'), 'utf8'))
}
