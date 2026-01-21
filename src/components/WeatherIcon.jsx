const ICONS = {
  clear: { icon: '☀️', label: 'Słonecznie' },
  partly_cloudy: { icon: '⛅', label: 'Częściowe zachmurzenie' },
  cloudy: { icon: '☁️', label: 'Zachmurzenie' },
  rain: { icon: '🌧️', label: 'Deszcz' },
  snow: { icon: '🌨️', label: 'Śnieg' },
  storm: { icon: '⛈️', label: 'Burza' },
  fog: { icon: '🌫️', label: 'Mgła' },
}

export default function WeatherIcon({ condition, size = 22 }) {
  const info = ICONS[condition] ?? { icon: '❓', label: 'Nieznane warunki' }

  return (
    <span
      title={info.label}
      aria-label={info.label}
      style={{ fontSize: size, lineHeight: 1 }}
    >
      {info.icon}
    </span>
  )
}
