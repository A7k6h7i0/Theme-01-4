import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import RestaurantDemo from './demos/Restaurant/RestaurantHome'
import AgencyDemo from './demos/Agency/AgencyHome'
import MedicalDemo from './demos/Medical/MedicalHome'
import RealEstateDemo from './demos/RealEstate/RealEstateHome'
import ConstructionDemo from './demos/Construction/ConstructionHome'
import TravelDemo from './demos/Travel/TravelHome'
import EducationDemo from './demos/Education/EducationHome'
import LawDemo from './demos/Law/LawHome'
import FitnessDemo from './demos/Fitness/FitnessHome'
import EcommerceDemo from './demos/Ecommerce/EcommerceHome'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/demo/restaurant/*" element={<RestaurantDemo />} />
      <Route path="/demo/agency/*" element={<AgencyDemo />} />
      <Route path="/demo/medical/*" element={<MedicalDemo />} />
      <Route path="/demo/realestate/*" element={<RealEstateDemo />} />
      <Route path="/demo/construction/*" element={<ConstructionDemo />} />
      <Route path="/demo/travel/*" element={<TravelDemo />} />
      <Route path="/demo/education/*" element={<EducationDemo />} />
      <Route path="/demo/law/*" element={<LawDemo />} />
      <Route path="/demo/fitness/*" element={<FitnessDemo />} />
      <Route path="/demo/ecommerce/*" element={<EcommerceDemo />} />
    </Routes>
  )
}

export default App
