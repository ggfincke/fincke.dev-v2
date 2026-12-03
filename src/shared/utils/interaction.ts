// src/shared/utils/interaction.ts
// shared helpers for nested interactive elements

import type { MouseEvent } from 'react'

// controls that own their clicks; a portaled tooltip still bubbles its
// events through the react tree to the row or card that rendered it
const NESTED_CONTROL_SELECTOR = 'a, button, [role="tooltip"]'

// true when a click on a row or card is the container's own: no nested
// control was pressed & no text selection ended inside it
export function isBareContainerClick(event: MouseEvent<HTMLElement>): boolean
{
  const { target, currentTarget } = event

  if (target instanceof Element && target.closest(NESTED_CONTROL_SELECTOR))
  {
    return false
  }

  const selection = window.getSelection()
  const endsSelection =
    selection !== null &&
    selection.toString() !== '' &&
    selection.containsNode(currentTarget, true)

  return !endsSelection
}
