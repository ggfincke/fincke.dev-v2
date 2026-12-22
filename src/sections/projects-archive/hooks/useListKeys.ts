// src/sections/projects-archive/hooks/useListKeys.ts
// arrow, home & end keys that walk a list of links & follow them

import { useEffect, type RefObject } from 'react'

import { hasModifierKey } from '~/sections/projects-archive/utils/modifierKeys'

// index a key moves to; undefined for a key the list doesn't use
function getNextIndex(
  key: string,
  index: number,
  count: number
): number | undefined
{
  switch (key)
  {
    case 'ArrowDown':
      return Math.min(index + 1, count - 1)
    case 'ArrowUp':
      return Math.max(index - 1, 0)
    case 'Home':
      return 0
    case 'End':
      return count - 1
    default:
      return undefined
  }
}

// w/ nothing focused the keys walk the list too, like a mail app, but only
// while the page has no use for them: a short or pinch-zoomed window scrolls
function isListKeyTarget(
  list: HTMLElement,
  target: EventTarget | null
): boolean
{
  if (target !== document.body)
  {
    return list.contains(target as Node)
  }
  const viewHeight = window.visualViewport?.height ?? window.innerHeight
  return document.documentElement.scrollHeight <= Math.ceil(viewHeight)
}

export function useListKeys(listRef: RefObject<HTMLElement | null>)
{
  useEffect(() =>
  {
    // focused row that a key press hasn't followed yet
    let pending: HTMLElement | undefined

    function followPending()
    {
      pending?.click()
      pending = undefined
    }

    function handleKeyDown(event: KeyboardEvent)
    {
      const list = listRef.current
      if (
        !list ||
        hasModifierKey(event) ||
        !isListKeyTarget(list, event.target)
      )
      {
        return
      }

      const rows = [...list.querySelectorAll('a')]
      const focusedIndex = rows.findIndex((row) => row === event.target)
      const index =
        focusedIndex >= 0
          ? focusedIndex
          : rows.findIndex((row) => row.hasAttribute('aria-current'))
      const nextIndex = getNextIndex(event.key, index, rows.length)
      if (nextIndex === undefined)
      {
        return
      }

      event.preventDefault()
      pending = rows[nextIndex]
      pending.focus({ preventScroll: true })
      pending.scrollIntoView({ block: 'nearest' })
      // safari throws when a page changes the url too often, so a held key
      // only moves focus & its release follows the last row
      if (!event.repeat)
      {
        followPending()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', followPending)
    // a window that loses focus never sees the release
    window.addEventListener('blur', followPending)
    return () =>
    {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', followPending)
      window.removeEventListener('blur', followPending)
    }
  }, [listRef])
}
