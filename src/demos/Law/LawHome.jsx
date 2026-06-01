import { Routes, Route } from 'react-router-dom'
import LawMain from './pages/LawMain'

const LawHome = () => {
  return (
    <Routes>
      <Route path="/" element={<LawMain />} />
    </Routes>
  )
}

export default LawHome
