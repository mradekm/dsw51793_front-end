import { configureStore } from '@reduxjs/toolkit'
import unitsReducer from './unitsSlice.js'

export const store = configureStore({
  reducer: {
    units: unitsReducer,
  },
})
