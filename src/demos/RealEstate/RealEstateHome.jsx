import { Routes, Route } from 'react-router-dom'
import RealEstateMain from './pages/RealEstateMain'

const RealEstateHome = () => {
  return (
    <Routes>
      <Route path="/" element={<RealEstateMain />} />
    </Routes>
  )
}

export default RealEstateHome
