export function convertCelsiusToUnit(celsius, unit) {
  if (typeof celsius !== 'number' || Number.isNaN(celsius)) return null

  switch (unit) {
    case 'F':
      return celsius * (9 / 5) + 32
    case 'K':
      return celsius + 273.15
    case 'C':
    default:
      return celsius
  }
}

export function formatTemperatureFromC(celsius, unit) {
  const v = convertCelsiusToUnit(celsius, unit)
  if (v === null) return '—'

  const rounded = Math.round(v * 10) / 10

  switch (unit) {
    case 'K':
      return `${rounded} K`
    case 'F':
      return `${rounded} °F`
    case 'C':
    default:
      return `${rounded} °C`
  }
}

export function formatTemperatureRangeFromC(minC, maxC, unit) {
  return `${formatTemperatureFromC(minC, unit)} – ${formatTemperatureFromC(maxC, unit)}`
}
