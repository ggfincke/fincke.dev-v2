// scripts/lib/html.ts
// html escaping for markup the scripts generate

// safe for text content & double-quoted attribute values
export function escapeHtml(value: string): string
{
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}
