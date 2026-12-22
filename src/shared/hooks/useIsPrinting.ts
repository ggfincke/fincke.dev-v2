// src/shared/hooks/useIsPrinting.ts
// true from beforeprint to afterprint

import { useSyncExternalStore } from 'react'

let isPrinting = false

function subscribe(onStoreChange: () => void): () => void
{
  const handlePrint = (event: Event) =>
  {
    isPrinting = event.type === 'beforeprint'
    onStoreChange()
  }

  window.addEventListener('beforeprint', handlePrint)
  window.addEventListener('afterprint', handlePrint)
  return () =>
  {
    window.removeEventListener('beforeprint', handlePrint)
    window.removeEventListener('afterprint', handlePrint)
  }
}

// chrome counts the pages before media query listeners run, so content that
// depends on the paper size has to be settled here, in beforeprint
export function useIsPrinting(): boolean
{
  return useSyncExternalStore(subscribe, () => isPrinting)
}
