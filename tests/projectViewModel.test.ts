// tests/projectViewModel.test.ts
// focused coverage for shared project view metadata

import { describe, expect, it } from 'vitest'

import { getProjectLiveLabel } from '~/shared/utils/projectLinks'
import { getProjectViewModel } from '~/shared/utils/projectViewModel'

import { getProjectFixture } from '~/tests/fixtures'

describe('project view model', () =>
{
  it('derives stable display metadata from project content', () =>
  {
    const viewModel = getProjectViewModel(
      getProjectFixture('mdx-preview-for-vs-code')
    )

    expect(viewModel.primaryHref).toBe(
      'https://marketplace.visualstudio.com/items?itemName=ggfincke.vsc-mdx-preview'
    )
    expect(viewModel.periodLabel).toBe('Jan 2026 – Present')
    expect(viewModel.imagePath).toBeDefined()
  })

  it('falls back to repository links when no live URL exists', () =>
  {
    const viewModel = getProjectViewModel(getProjectFixture('loom'))

    expect(viewModel.primaryHref).toBe('https://github.com/ggfincke/loom')
  })

  it('uses explicit project content status for link and media availability', () =>
  {
    const viewModel = getProjectViewModel(
      getProjectFixture('reactive-workbench')
    )

    expect(viewModel.primaryHref).toBeUndefined()
    expect(viewModel.imagePath).toBeUndefined()
  })

  it('falls back to the authored version when no release was resolved', () =>
  {
    const viewModel = getProjectViewModel(getProjectFixture('minecart-v2'))

    expect(viewModel.version).toBe('v0.1.0')
  })
})

describe('project live labels', () =>
{
  it('maps known URL types to stable labels', () =>
  {
    expect(
      getProjectLiveLabel(
        '/assets/projects/documents/MATH_452_-_Final_Report.pdf'
      )
    ).toBe('View Report')

    expect(
      getProjectLiveLabel(
        'https://marketplace.visualstudio.com/items?itemName=ggfincke.vsc-mdx-preview'
      )
    ).toBe('VS Code Marketplace')

    expect(getProjectLiveLabel('https://fincke.dev')).toBe('View Live Site')
  })
})
