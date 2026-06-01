import { Routes, Route } from 'react-router-dom'
import EducationMain from './pages/EducationMain'

const EducationHome = () => {
  return (
    <Routes>
      <Route path="/" element={<EducationMain />} />
    </Routes>
  )
}

export default EducationHome
