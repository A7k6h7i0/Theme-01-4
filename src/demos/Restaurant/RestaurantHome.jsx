import { Routes, Route } from 'react-router-dom'
import RestaurantMain from './pages/RestaurantMain'
import Menu from './pages/Menu'
import About from './pages/About'
import Contact from './pages/Contact'

const RestaurantHome = () => {
  return (
    <Routes>
      <Route path="/" element={<RestaurantMain />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

export default RestaurantHome
