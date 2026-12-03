// tests/lintRules.test.ts
// coverage for the local lint rules whose autofixers rewrite source files

import { Linter } from 'eslint'
import { describe, expect, it } from 'vitest'

import localRules from '../packages/eslint-config/rules/index.js'

const REPO_ROOT = '/work/fincke.dev-v2'
const SRC_CHECKOUT_ROOT = '/home/dev/src/fincke.dev-v2'

// lints one in-memory file w/ a single local rule, then applies its autofix
function lintAndFix(
  ruleName: string,
  cwd: string,
  relativePath: string,
  code: string
)
{
  const linter = new Linter({ cwd })
  const config: Linter.Config = {
    files: ['**/*.{ts,tsx}'],
    plugins: { ggfincke: localRules },
    linterOptions: { reportUnusedDisableDirectives: 'off' },
    rules: { [`ggfincke/${ruleName}`]: 'error' },
  }
  const filename = `${cwd}/${relativePath}`

  return {
    messageIds: linter
      .verify(code, config, { filename })
      .map((message) => message.messageId),
    output: linter.verifyAndFix(code, config, { filename }).output,
  }
}

describe('file-header rule', () =>
{
  it('reports a wrong header outside src and fixes it to the repo-relative path', () =>
  {
    const { messageIds, output } = lintAndFix(
      'file-header',
      REPO_ROOT,
      'scripts/lib/paths.ts',
      '// totally/wrong.ts\n// shared paths\n\nexport const value = 1\n'
    )

    expect(messageIds).toEqual(['invalidPath'])
    expect(output).toBe(
      '// scripts/lib/paths.ts\n// shared paths\n\nexport const value = 1\n'
    )
  })

  it('ignores a src segment in the checkout path', () =>
  {
    const correct =
      '// src/app/App.tsx\n// app shell\n\nexport const value = 1\n'
    const accepted = lintAndFix(
      'file-header',
      SRC_CHECKOUT_ROOT,
      'src/app/App.tsx',
      correct
    )

    expect(accepted.messageIds).toEqual([])
    expect(accepted.output).toBe(correct)

    const fixed = lintAndFix(
      'file-header',
      SRC_CHECKOUT_ROOT,
      'scripts/lib/paths.ts',
      '// lib/paths.ts\n// shared paths\n\nexport const value = 1\n'
    )

    expect(fixed.messageIds).toEqual(['invalidPath'])
    expect(fixed.output).toBe(
      '// scripts/lib/paths.ts\n// shared paths\n\nexport const value = 1\n'
    )
  })
})

describe('comment-style-guide rule', () =>
{
  it('leaves urls, flags, rule names & directive comments untouched', () =>
  {
    const code = [
      '#!/usr/bin/env -S bun --with-flag',
      '// see https://example.com/working-with-git/and-more?with=1&and=2',
      '// run bunx playwright install --with-deps chromium',
      '// the no-with rule & Array.prototype.with() stay as written',
      '/* eslint-disable no-with */',
      '// @ts-expect-error clashes with lib types and globals',
      'export const value = 1',
      '',
    ].join('\n')

    const { messageIds, output } = lintAndFix(
      'comment-style-guide',
      REPO_ROOT,
      'scripts/probe.ts',
      code
    )

    expect(messageIds).toEqual([])
    expect(output).toBe(code)
  })

  it('still fixes plain standalone words', () =>
  {
    const { messageIds, output } = lintAndFix(
      'comment-style-guide',
      REPO_ROOT,
      'scripts/probe.ts',
      '// cats and dogs with fleas\nexport const value = 1\n'
    )

    expect(messageIds).toEqual(['useAmpersand', 'useWith'])
    expect(output).toBe('// cats & dogs w/ fleas\nexport const value = 1\n')
  })
})
