/** Whole years elapsed since an ISO year-month (e.g. "2022-12"). */
export function yearsSince(isoYearMonth: string, now: Date = new Date()): number {
  const [year, month] = isoYearMonth.split('-').map(Number)
  if (!year || !month) return 0
  const months = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month)
  return Math.max(0, Math.floor(months / 12))
}

export function formatTime(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone,
  }).format(date)
}
