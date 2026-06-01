import { Routes, Route } from 'react-router-dom'
import TravelMain from './pages/TravelMain'

const TravelHome = () => {
  return (
    <Routes>
      <Route path="/" element={<TravelMain />} />
    </Routes>
  )
}

export default TravelHome
