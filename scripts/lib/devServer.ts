// scripts/lib/devServer.ts
// shared probe + early-exit for scripts that depend on a local dev/preview server

const TIMEOUT_MS = 15_000
const INTERVAL_MS = 250

// probe a base URL; logs the hint & exits 1 if it never answers
export async function requireRunningServer(
  baseUrl: string,
  hint: string
): Promise<void>
{
  const deadline = Date.now() + TIMEOUT_MS

  // every probe & pause is cut to the time left, so a server that accepts
  // the connection but never answers can't outlast the timeout
  for (
    let remaining = TIMEOUT_MS;
    remaining > 0;
    remaining = deadline - Date.now()
  )
  {
    if (await isServerReachable(baseUrl, remaining))
    {
      return
    }

    await sleep(Math.min(INTERVAL_MS, Math.max(deadline - Date.now(), 0)))
  }

  console.error(`\nServer not reachable at ${baseUrl}\n${hint}\n`)
  process.exit(1)
}

async function isServerReachable(
  baseUrl: string,
  timeoutMs: number
): Promise<boolean>
{
  try
  {
    const res = await fetch(baseUrl, {
      signal: AbortSignal.timeout(timeoutMs),
    })
    return res.ok
  }
  catch
  {
    return false
  }
}

function sleep(ms: number): Promise<void>
{
  return new Promise((resolve) => setTimeout(resolve, ms))
}
