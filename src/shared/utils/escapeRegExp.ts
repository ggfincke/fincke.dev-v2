// src/shared/utils/escapeRegExp.ts
// escapes regex metacharacters so text can be matched literally

export function escapeRegExp(value: string): string
{
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
