function pad2(n) {
  return String(n).padStart(2, '0')
}

export function toISODateLocal(date) {
  const y = date.getFullYear()
  const m = pad2(date.getMonth() + 1)
  const d = pad2(date.getDate())
  return `${y}-${m}-${d}`
}

export function addDaysLocalISO(baseDate, days) {
  const d = new Date(baseDate)
  // noon avoids DST edge cases
  d.setHours(12, 0, 0, 0)
  d.setDate(d.getDate() + days)
  return toISODateLocal(d)
}

export function formatDayLabel(isoDate, locale = 'pl-PL') {
  const d = new Date(`${isoDate}T12:00:00`)
  return new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
  }).format(d)
}
