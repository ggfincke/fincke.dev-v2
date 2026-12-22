// src/sections/projects-archive/utils/modifierKeys.ts
// tells a plain key press or click from a browser shortcut

interface ModifierKeys
{
  altKey: boolean
  ctrlKey: boolean
  metaKey: boolean
  shiftKey: boolean
}

export function hasModifierKey(event: ModifierKeys): boolean
{
  return event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
}
