import { Routes, Route } from 'react-router-dom'
import EcommerceMain from './pages/EcommerceMain'

const EcommerceHome = () => {
  return (
    <Routes>
      <Route path="/" element={<EcommerceMain />} />
    </Routes>
  )
}

export default EcommerceHome
