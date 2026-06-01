import { motion } from 'framer-motion'
import { Home, Building, Key, MapPin } from 'lucide-react'
import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Card from '../../../components/Card'
import Footer from '../../../components/Footer'
import './RealEstateMain.css'

const RealEstateMain = () => {
  const navItems = [
    { label: '← All Demos', path: '/' },
    { label: 'Home', path: '/demo/realestate' },
    { label: 'Properties', path: '/demo/realestate' },
    { label: 'About', path: '/demo/realestate' },
    { label: 'Contact', path: '/demo/realestate' }
  ]

  const properties = [
    { title: 'Luxury Villa', description: '4 Bed | 3 Bath | 3500 sqft', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80', price: '$1,250,000' },
    { title: 'Modern Apartment', description: '2 Bed | 2 Bath | 1200 sqft', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80', price: '$450,000' },
    { title: 'Family Home', description: '5 Bed | 4 Bath | 4200 sqft', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', price: '$875,000' }
  ]

  return (
    <div className="realestate-theme">
      <Navbar items={navItems} cta={{ label: 'List Property', variant: 'primary' }} />
      <Hero
        title="Find Your Dream Home"
        subtitle="Premium Real Estate"
        description="Discover luxury properties in the most desirable locations"
        image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80"
        buttons={[{ label: 'Browse Properties', variant: 'white', size: 'xl' }]}
      />
      <Section title="Featured Properties" subtitle="Exclusive Listings" background="white">
        <div className="grid grid-3">
          {properties.map((property, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card image={property.image} title={property.title} subtitle={property.description} badge={property.price} />
            </motion.div>
          ))}
        </div>
      </Section>
      <Footer
        description="Your trusted partner in finding the perfect property."
        columns={[{ title: 'Quick Links', links: [{ label: 'Properties', path: '/demo/realestate' }] }]}
        social={[{ platform: 'facebook', url: '#' }]}
      />
    </div>
  )
}

export default RealEstateMain
