import { useEffect, useState } from 'react'
import { formatTime } from '../lib/date'

/** Current time in a given IANA time zone, refreshed on the minute. */
export function useLocalTime(timeZone: string): string {
  const [time, setTime] = useState(() => formatTime(new Date(), timeZone))

  useEffect(() => {
    let interval: number | undefined
    const tick = () => setTime(formatTime(new Date(), timeZone))
    // Align updates to the start of each minute.
    const timeout = window.setTimeout(() => {
      tick()
      interval = window.setInterval(tick, 60_000)
    }, 60_000 - (Date.now() % 60_000))

    return () => {
      window.clearTimeout(timeout)
      if (interval) window.clearInterval(interval)
    }
  }, [timeZone])

  return time
}
