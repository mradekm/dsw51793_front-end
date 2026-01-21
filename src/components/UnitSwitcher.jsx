import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectTemperatureUnit,
  setTemperatureUnit,
  TemperatureUnit,
} from '../store/unitsSlice.js'

export default function UnitSwitcher() {
  const unit = useSelector(selectTemperatureUnit)
  const dispatch = useDispatch()

  const onChange = useCallback(
    (e) => {
      dispatch(setTemperatureUnit(e.target.value))
    },
    [dispatch],
  )

  return (
    <label
      className="muted"
      style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}
    >
      Jednostka
      <select value={unit} onChange={onChange} aria-label="Jednostka temperatury">
        <option value={TemperatureUnit.C}>°C</option>
        <option value={TemperatureUnit.F}>°F</option>
        <option value={TemperatureUnit.K}>K</option>
      </select>
    </label>
  )
}
