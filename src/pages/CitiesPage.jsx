import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import ForecastTable from '../components/ForecastTable.jsx'
import SearchBar from '../components/SearchBar.jsx'
import WeatherIcon from '../components/WeatherIcon.jsx'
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
  const [selectedCityId, setSelectedCityId] = useState(cities[0]?.id ?? null)
  const [previewState, previewDispatch] = useReducer(previewReducer, {
    selectedDayIndex: 0,
  })

  const onQueryChange = useCallback((value) => setQuery(value), [])

  const normalizedQuery = query.trim().toLowerCase()

  const filteredCities = useMemo(() => {
    if (!normalizedQuery) return cities

    return cities.filter((c) => c.name.toLowerCase().includes(normalizedQuery))
  }, [normalizedQuery])

  const activeCityId = useMemo(() => {
    if (!selectedCityId) return filteredCities[0]?.id ?? null
    if (filteredCities.some((c) => c.id === selectedCityId)) return selectedCityId
    return filteredCities[0]?.id ?? null
  }, [filteredCities, selectedCityId])

  useEffect(() => {
    // When user changes selected city, reset selected forecast day.
    previewDispatch({ type: 'reset' })
  }, [activeCityId])

  const selectedCity = useMemo(() => {
    if (!activeCityId) return null
    return cities.find((c) => c.id === activeCityId) ?? null
  }, [activeCityId])

  return (
    <div>
      <div className="page-grid">
        <aside className="panel sidebar" aria-label="Lista miast">
          <h1 className="section-title">Miejscowości</h1>
          <div className="sidebar-search">
            <SearchBar value={query} onChange={onQueryChange} />
            <div className="muted" style={{ marginTop: '0.5rem' }}>
              Widocznych: {filteredCities.length}
            </div>
          </div>

          <ul className="city-list">
            {filteredCities.map((city) => {
              const active = city.id === activeCityId

              return (
                <li key={city.id} className={active ? 'active' : undefined}>
                  <button
                    type="button"
                    className="city-row"
                    onClick={() => setSelectedCityId(city.id)}
                    aria-current={active ? 'true' : undefined}
                  >
                    <div className="city-row-main">
                      <div className="city-row-name">{city.name}</div>
                      <div className="city-row-meta">
                        <span className="muted">({city.country})</span>
                      </div>
                    </div>
                    <div className="city-row-kpi">
                      <div className="city-row-temp">
                        {formatTemperatureFromC(city.current.tempC, unit)}
                      </div>
                      <WeatherIcon condition={city.current.condition} size={18} />
                    </div>
                  </button>
                </li>
              )
            })}
          </ul>
        </aside>

        <main className="panel content" aria-label="Podgląd wybranego miasta">
          {!selectedCity ? (
            <div className="muted">Brak miasta do wyświetlenia.</div>
          ) : (
            <>
              <div className="city-hero">
                <div>
                  <div className="muted">{selectedCity.country}</div>
                  <h2 className="city-title">{selectedCity.name}</h2>
                  <div className="city-subtitle">
                    Aktualnie: <strong>{formatTemperatureFromC(selectedCity.current.tempC, unit)}</strong>{' '}
                    <span style={{ marginLeft: '0.35rem' }}>
                      <WeatherIcon condition={selectedCity.current.condition} size={20} />
                    </span>
                  </div>
                </div>

                <div className="actions" style={{ marginTop: 0 }}>
                  <Link to={`/city/${selectedCity.id}`}>Szczegóły →</Link>
                </div>
              </div>

              <div className="info-grid">
                <div className="info-row">
                  <div className="info-label">Opady</div>
                  <div className="info-value">
                    {selectedCity.current.precipProb}% • {selectedCity.current.precipType} • {selectedCity.current.precipMm} mm/m²
                  </div>
                </div>
                <div className="info-row">
                  <div className="info-label">Wiatr</div>
                  <div className="info-value">
                    {selectedCity.current.windKmh} km/h ({selectedCity.current.windDir})
                  </div>
                </div>
                <div className="info-row">
                  <div className="info-label">Zachmurzenie</div>
                  <div className="info-value">{selectedCity.current.cloudiness}%</div>
                </div>
              </div>

              <h3 className="section-title" style={{ marginTop: '1.2rem' }}>
                Prognoza 5-dniowa
              </h3>
              <div className="muted" style={{ marginTop: '0.35rem' }}>
                Kliknij wiersz, aby wybrać dzień (useReducer).
              </div>

              <ForecastTable
                days={selectedCity.forecast}
                unit={unit}
                selectedIndex={previewState.selectedDayIndex}
                onSelect={(idx) => previewDispatch({ type: 'setSelectedDayIndex', index: idx })}
              />
            </>
          )}
        </main>
      </div>
    </div>
  )
}
