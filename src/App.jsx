import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import CitiesPage from './pages/CitiesPage.jsx'
import CityDetailsPage from './pages/CityDetailsPage.jsx'
import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<CitiesPage />} />
        <Route path="/city/:cityId" element={<CityDetailsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
