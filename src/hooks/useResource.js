import { useEffect, useState } from 'react'

export default function useResource(load, key = '') {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function request() {
      try {
        const data = await load(key, { signal: controller.signal })
        if (!controller.signal.aborted) setResult({ key, attempt, status: 'ready', data })
      } catch {
        if (!controller.signal.aborted) setResult({ key, attempt, status: 'error' })
      }
    }

    request()
    return () => controller.abort()
  }, [load, key, attempt])

  const current = result?.key === key && result.attempt === attempt ? result : { status: 'loading' }
  return { ...current, retry: () => setAttempt((previous) => previous + 1) }
}
