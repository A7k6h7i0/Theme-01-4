import { Routes, Route } from 'react-router-dom'
import FitnessMain from './pages/FitnessMain'

const FitnessHome = () => {
  return (
    <Routes>
      <Route path="/" element={<FitnessMain />} />
    </Routes>
  )
}

export default FitnessHome
