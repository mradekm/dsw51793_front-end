import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import CityCard from '../components/CityCard.jsx'
import ForecastDayCard from '../components/ForecastDayCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import WeatherIcon from '../components/WeatherIcon.jsx'
import WeatherStat from '../components/WeatherStat.jsx'
import { cities } from '../data/cities.js'
import { selectTemperatureUnit } from '../store/unitsSlice.js'
import { formatTemperatureFromC } from '../utils/temperature.js'

function previewReducer(state, action) {
  switch (action.type) {
    case 'reset':
      return { selectedDayIndex: 0 }
    case 'setSelectedDayIndex':
      return { ...state, selectedDayIndex: action.index }
    default:
      return state
  }
}

export default function CitiesPage() {
  const unit = useSelector(selectTemperatureUnit)

  const [query, setQuery] = useState('')
  const [selectedCityId, setSelectedCityId] = useState(null)
  const [previewState, previewDispatch] = useReducer(previewReducer, {
    selectedDayIndex: 0,
  })

  const onQueryChange = useCallback((value) => setQuery(value), [])
  const onPreview = useCallback((cityId) => setSelectedCityId(cityId), [])

  useEffect(() => {
    // When user changes selected city, reset selected forecast day.
    previewDispatch({ type: 'reset' })
  }, [selectedCityId])

  const normalizedQuery = query.trim().toLowerCase()

  const filteredCities = useMemo(() => {
    if (!normalizedQuery) return cities

    return cities.filter((c) => c.name.toLowerCase().includes(normalizedQuery))
  }, [normalizedQuery])

  const selectedCity = useMemo(() => {
    if (!selectedCityId) return null
    return cities.find((c) => c.id === selectedCityId) ?? null
  }, [selectedCityId])

  return (
    <div>
      <section className="panel">
        <h1 style={{ margin: 0 }}>Lista miejscowości</h1>
        <p className="muted" style={{ marginTop: '0.35rem', marginBottom: '0.9rem' }}>
          Wpisz nazwę, aby przefiltrować listę. Kliknij „Podgląd”, aby przełączać się między miastami (useState).
        </p>

        <div className="row">
          <div style={{ minWidth: 240, flex: '2 1 320px' }}>
            <SearchBar value={query} onChange={onQueryChange} />
          </div>
          <div className="muted" style={{ textAlign: 'right', flex: '1 1 200px' }}>
            Widocznych miast: {filteredCities.length}
          </div>
        </div>
      </section>

      <section className="grid" aria-label="Lista miast">
        {filteredCities.map((city) => (
          <CityCard key={city.id} city={city} unit={unit} onPreview={onPreview} />
        ))}
      </section>

      {selectedCity && (
        <section
          className="panel"
          style={{ marginTop: '1rem' }}
          aria-label="Podgląd wybranej miejscowości"
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <h2 style={{ margin: 0 }}>{selectedCity.name}</h2>
              <div className="muted" style={{ marginTop: '0.25rem' }}>
                Aktualnie: {formatTemperatureFromC(selectedCity.current.tempC, unit)}{' '}
                <span style={{ marginLeft: '0.35rem' }}>
                  <WeatherIcon condition={selectedCity.current.condition} size={22} />
                </span>
              </div>
            </div>

            <div className="actions" style={{ marginTop: 0 }}>
              <Link to={`/city/${selectedCity.id}`}>Przejdź do szczegółów →</Link>
            </div>
          </div>

          <div className="stats">
            <WeatherStat
              label="Opady (prawdopodobieństwo / rodzaj / ilość)"
              value={`${selectedCity.current.precipProb}% • ${selectedCity.current.precipType} • ${selectedCity.current.precipMm} mm/m²`}
            />
            <WeatherStat
              label="Wiatr (prędkość / kierunek)"
              value={`${selectedCity.current.windKmh} km/h (${selectedCity.current.windDir})`}
            />
            <WeatherStat label="Zachmurzenie" value={`${selectedCity.current.cloudiness}%`} />
          </div>

          <h3 style={{ marginTop: '1.1rem', marginBottom: '0.25rem' }}>Prognoza na 5 dni</h3>
          <p className="muted" style={{ marginTop: 0 }}>
            Kliknij dzień, aby przełączać szczegóły prognozy w podglądzie (useReducer).
          </p>

          <div className="forecast" style={{ marginTop: '0.8rem' }}>
            {selectedCity.forecast.map((day, idx) => (
              <ForecastDayCard
                key={day.date}
                day={day}
                unit={unit}
                selected={idx === previewState.selectedDayIndex}
                onSelect={() => previewDispatch({ type: 'setSelectedDayIndex', index: idx })}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
