import { Routes, Route } from 'react-router-dom'
import AgencyMain from './pages/AgencyMain'
import Portfolio from './pages/Portfolio'
import Services from './pages/Services'
import Contact from './pages/Contact'

const AgencyHome = () => {
  return (
    <Routes>
      <Route path="/" element={<AgencyMain />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/services" element={<Services />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

export default AgencyHome
