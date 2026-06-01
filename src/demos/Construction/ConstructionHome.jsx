import { Routes, Route } from 'react-router-dom'
import ConstructionMain from './pages/ConstructionMain'

const ConstructionHome = () => {
  return (
    <Routes>
      <Route path="/" element={<ConstructionMain />} />
    </Routes>
  )
}

export default ConstructionHome
