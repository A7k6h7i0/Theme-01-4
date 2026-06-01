import { motion } from 'framer-motion'
import { HardHat, Building, Wrench, Award } from 'lucide-react'
import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Card from '../../../components/Card'
import Footer from '../../../components/Footer'
import './ConstructionMain.css'

const ConstructionMain = () => {
  const navItems = [
    { label: '← All Demos', path: '/' },
    { label: 'Home', path: '/demo/construction' },
    { label: 'Projects', path: '/demo/construction' },
    { label: 'Services', path: '/demo/construction' },
    { label: 'Contact', path: '/demo/construction' }
  ]

  const projects = [
    { title: 'Commercial Complex', description: 'Modern office building', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80' },
    { title: 'Residential Tower', description: 'Luxury apartments', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80' },
    { title: 'Shopping Mall', description: 'Retail development', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80' }
  ]

  return (
    <div className="construction-theme">
      <Navbar items={navItems} cta={{ label: 'Get Quote', variant: 'primary' }} />
      <Hero
        title="Building Tomorrow Today"
        subtitle="Premier Construction"
        description="Expert construction services for commercial and residential projects"
        image="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80"
        buttons={[{ label: 'View Projects', variant: 'white', size: 'xl' }]}
      />
      <Section title="Recent Projects" subtitle="Our Work" background="white">
        <div className="grid grid-3">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card image={project.image} title={project.title} subtitle={project.description} />
            </motion.div>
          ))}
        </div>
      </Section>
      <Footer
        description="Building excellence with quality and integrity."
        columns={[{ title: 'Services', links: [{ label: 'All Services', path: '/demo/construction' }] }]}
        social={[{ platform: 'facebook', url: '#' }]}
      />
    </div>
  )
}

export default ConstructionMain
