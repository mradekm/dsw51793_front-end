import WeatherIcon from './WeatherIcon.jsx'
import { formatDayLabel } from '../utils/date.js'
import { formatTemperatureRangeFromC } from '../utils/temperature.js'

// (Legacy component kept for reference; the app uses ForecastTable now.)
export default function ForecastDayCard({ day, unit, selected, onSelect }) {
  const className = `card forecast-day ${selected ? 'active' : ''}`

  return (
    <button
      type="button"
      className={className}
      onClick={onSelect}
      style={{ textAlign: 'left', width: '100%' }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        <div>
          <div style={{ fontWeight: 700 }}>{formatDayLabel(day.date)}</div>
          <div className="muted" style={{ marginTop: '0.1rem' }}>
            {formatTemperatureRangeFromC(day.tempMinC, day.tempMaxC, unit)}
          </div>
        </div>
        <WeatherIcon condition={day.condition} size={26} />
      </div>

      <div className="muted" style={{ marginTop: '0.5rem' }}>
        Opady: {day.precipProb}% • {day.precipType} • {day.precipMm} mm/m²
      </div>
      <div className="muted">
        Wiatr: {day.windKmh} km/h ({day.windDir}) • Zachmurzenie: {day.cloudiness}%
      </div>
    </button>
  )
}
