import { motion } from 'framer-motion'
import { Plane, MapPin, Calendar, Globe } from 'lucide-react'
import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Card from '../../../components/Card'
import Footer from '../../../components/Footer'
import './TravelMain.css'

const TravelMain = () => {
  const navItems = [
    { label: '← All Demos', path: '/' },
    { label: 'Home', path: '/demo/travel' },
    { label: 'Destinations', path: '/demo/travel' },
    { label: 'Tours', path: '/demo/travel' },
    { label: 'Contact', path: '/demo/travel' }
  ]

  const destinations = [
    { title: 'Paris, France', description: 'City of Lights and Romance', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80', price: 'From $1,299' },
    { title: 'Bali, Indonesia', description: 'Tropical Paradise', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80', price: 'From $899' },
    { title: 'Tokyo, Japan', description: 'Modern Meets Traditional', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80', price: 'From $1,599' }
  ]

  return (
    <div className="travel-theme">
      <Navbar items={navItems} cta={{ label: 'Book Now', variant: 'primary' }} />
      <Hero
        title="Explore the World"
        subtitle="Adventure Awaits"
        description="Discover amazing destinations and create unforgettable memories"
        image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80"
        buttons={[{ label: 'Browse Tours', variant: 'white', size: 'xl' }]}
      />
      <Section title="Popular Destinations" subtitle="Where to Go" background="white">
        <div className="grid grid-3">
          {destinations.map((dest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card image={dest.image} title={dest.title} subtitle={dest.description} badge={dest.price} />
            </motion.div>
          ))}
        </div>
      </Section>
      <Footer
        description="Your gateway to incredible travel experiences around the world."
        columns={[{ title: 'Explore', links: [{ label: 'All Destinations', path: '/demo/travel' }] }]}
        social={[{ platform: 'facebook', url: '#' }, { platform: 'instagram', url: '#' }]}
      />
    </div>
  )
}

export default TravelMain
