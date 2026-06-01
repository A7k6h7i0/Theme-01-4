import { Routes, Route } from 'react-router-dom'
import MedicalMain from './pages/MedicalMain'

const MedicalHome = () => {
  return (
    <Routes>
      <Route path="/" element={<MedicalMain />} />
    </Routes>
  )
}

export default MedicalHome
