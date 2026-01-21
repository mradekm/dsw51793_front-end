import { Link } from 'react-router-dom'
import WeatherIcon from './WeatherIcon.jsx'
import { formatTemperatureFromC } from '../utils/temperature.js'

export default function CityCard({ city, unit, onPreview }) {
  return (
    <div className="card">
      <h3>
        {city.name}{' '}
        <span className="muted" style={{ fontWeight: 500 }}>
          ({city.country})
        </span>
      </h3>

      <div className="kpi">
        <div className="temp">{formatTemperatureFromC(city.current.tempC, unit)}</div>
        <WeatherIcon condition={city.current.condition} size={28} />
      </div>

      <div className="muted" style={{ marginTop: '0.25rem' }}>
        Opady: {city.current.precipProb}% • {city.current.precipType} • {city.current.precipMm} mm/m²
      </div>

      <div className="actions">
        <button type="button" onClick={() => onPreview(city.id)}>
          Podgląd
        </button>
        <Link to={`/city/${city.id}`}>Szczegóły →</Link>
      </div>
    </div>
  )
}
