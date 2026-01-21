import { createSlice } from '@reduxjs/toolkit'

export const TemperatureUnit = {
  C: 'C',
  F: 'F',
  K: 'K',
}

function isValidUnit(unit) {
  return unit === TemperatureUnit.C || unit === TemperatureUnit.F || unit === TemperatureUnit.K
}

const unitsSlice = createSlice({
  name: 'units',
  initialState: {
    temperatureUnit: TemperatureUnit.C,
  },
  reducers: {
    setTemperatureUnit: (state, action) => {
      if (isValidUnit(action.payload)) {
        state.temperatureUnit = action.payload
      }
    },
  },
})

export const { setTemperatureUnit } = unitsSlice.actions
export const selectTemperatureUnit = (state) => state.units.temperatureUnit

export default unitsSlice.reducer
