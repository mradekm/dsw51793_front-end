import { useEffect, useMemo, useReducer } from 'react'
import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import ForecastDayCard from '../components/ForecastDayCard.jsx'
import WeatherIcon from '../components/WeatherIcon.jsx'
import WeatherStat from '../components/WeatherStat.jsx'
import { findCityById } from '../data/cities.js'
import { selectTemperatureUnit } from '../store/unitsSlice.js'
import { formatTemperatureFromC, formatTemperatureRangeFromC } from '../utils/temperature.js'

function reducer(state, action) {
  switch (action.type) {
    case 'setSelectedIndex':
      return { ...state, selectedIndex: action.index }
    case 'reset':
      return { selectedIndex: 0 }
    default:
      return state
  }
}

export default function CityDetailsPage() {
  const { cityId } = useParams()
  const unit = useSelector(selectTemperatureUnit)

  const city = useMemo(() => findCityById(cityId), [cityId])
  const [state, dispatch] = useReducer(reducer, { selectedIndex: 0 })

  useEffect(() => {
    // Reset selected day when switching between cities.
    dispatch({ type: 'reset' })
    // small UX improvement
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [cityId])

  const selectedDay = useMemo(() => {
    if (!city?.forecast?.length) return null
    return city.forecast[state.selectedIndex] ?? city.forecast[0]
  }, [city, state.selectedIndex])

  if (!city) {
    return (
      <section className="panel">
        <h1 style={{ margin: 0 }}>Nie znaleziono miasta</h1>
        <p className="muted" style={{ marginTop: '0.5rem' }}>
          Brak danych dla: <code>{cityId}</code>
        </p>
        <div className="actions">
          <Link to="/">← Wróć do listy</Link>
        </div>
      </section>
    )
  }

  return (
    <div>
      <section className="panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <div className="muted">{city.country}</div>
            <h1 style={{ margin: 0 }}>{city.name}</h1>
            <div className="muted" style={{ marginTop: '0.35rem' }}>
              Bieżąca temperatura: {formatTemperatureFromC(city.current.tempC, unit)}{' '}
              <span style={{ marginLeft: '0.35rem' }}>
                <WeatherIcon condition={city.current.condition} size={22} />
              </span>
            </div>
          </div>

          <div className="actions" style={{ marginTop: 0 }}>
            <Link to="/">← Lista miast</Link>
          </div>
        </div>

        <div className="stats">
          <WeatherStat
            label="Opady (prawdopodobieństwo / rodzaj / ilość)"
            value={`${city.current.precipProb}% • ${city.current.precipType} • ${city.current.precipMm} mm/m²`}
          />
          <WeatherStat
            label="Wiatr (prędkość / kierunek)"
            value={`${city.current.windKmh} km/h (${city.current.windDir})`}
          />
          <WeatherStat label="Zachmurzenie" value={`${city.current.cloudiness}%`} />
        </div>
      </section>

      <section className="panel" style={{ marginTop: '1rem' }}>
        <h2 style={{ margin: 0 }}>Prognoza na 5 dni</h2>
        <p className="muted" style={{ marginTop: '0.35rem' }}>
          Kliknij dzień, aby zobaczyć szczegóły (sterowane przez <code>useReducer</code>).
        </p>

        <div className="forecast" style={{ marginTop: '0.8rem' }}>
          {city.forecast.map((day, idx) => (
            <ForecastDayCard
              key={day.date}
              day={day}
              unit={unit}
              selected={idx === state.selectedIndex}
              onSelect={() => dispatch({ type: 'setSelectedIndex', index: idx })}
            />
          ))}
        </div>
      </section>

      {selectedDay && (
        <section className="panel" style={{ marginTop: '1rem' }}>
          <h2 style={{ margin: 0 }}>Szczegóły wybranego dnia</h2>
          <div className="muted" style={{ marginTop: '0.35rem' }}>
            Temperatura (min–max): {formatTemperatureRangeFromC(selectedDay.tempMinC, selectedDay.tempMaxC, unit)}{' '}
            <span style={{ marginLeft: '0.35rem' }}>
              <WeatherIcon condition={selectedDay.condition} size={20} />
            </span>
          </div>

          <div className="stats">
            <WeatherStat
              label="Opady (prawdopodobieństwo / rodzaj / ilość)"
              value={`${selectedDay.precipProb}% • ${selectedDay.precipType} • ${selectedDay.precipMm} mm/m²`}
            />
            <WeatherStat
              label="Wiatr (prędkość / kierunek)"
              value={`${selectedDay.windKmh} km/h (${selectedDay.windDir})`}
            />
            <WeatherStat label="Zachmurzenie" value={`${selectedDay.cloudiness}%`} />
          </div>
        </section>
      )}
    </div>
  )
}
