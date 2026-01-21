import WeatherIcon from './WeatherIcon.jsx'
import { formatDayLabel } from '../utils/date.js'
import { formatTemperatureRangeFromC } from '../utils/temperature.js'

export default function ForecastTable({ days, unit, selectedIndex, onSelect }) {
  return (
    <div className="forecast-table-wrap">
      <table className="forecast-table">
        <thead>
          <tr>
            <th>Dzień</th>
            <th>Warunki</th>
            <th>Temp.</th>
            <th>Opady</th>
            <th>Wiatr</th>
            <th>Zachm.</th>
          </tr>
        </thead>
        <tbody>
          {days.map((day, idx) => (
            <tr
              key={day.date}
              className={idx === selectedIndex ? 'active' : undefined}
              onClick={() => onSelect(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onSelect(idx)
              }}
            >
              <td className="day">
                <span className="day-label">{formatDayLabel(day.date)}</span>
              </td>
              <td className="cond">
                <WeatherIcon condition={day.condition} size={20} />
              </td>
              <td className="temp">
                {formatTemperatureRangeFromC(day.tempMinC, day.tempMaxC, unit)}
              </td>
              <td className="precip">
                {day.precipProb}% • {day.precipType} • {day.precipMm} mm/m²
              </td>
              <td className="wind">
                {day.windKmh} km/h ({day.windDir})
              </td>
              <td className="cloud">{day.cloudiness}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
