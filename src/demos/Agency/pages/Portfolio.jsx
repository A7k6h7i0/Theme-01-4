import { motion } from 'framer-motion'
import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Card from '../../../components/Card'
import Footer from '../../../components/Footer'

const Portfolio = () => {
  const navItems = [
    { label: '← All Demos', path: '/' },
    { label: 'Home', path: '/demo/agency' },
    { label: 'Services', path: '/demo/agency/services' },
    { label: 'Portfolio', path: '/demo/agency/portfolio' },
    { label: 'Contact', path: '/demo/agency/contact' }
  ]

  const projects = [
    { title: 'Tech Startup', category: 'Branding', image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&q=80' },
    { title: 'E-commerce', category: 'Development', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80' },
    { title: 'Fashion Brand', category: 'Marketing', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80' },
    { title: 'Mobile App', category: 'UI/UX', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80' },
    { title: 'Restaurant', category: 'Web Design', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80' },
    { title: 'Real Estate', category: 'Branding', image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80' }
  ]

  return (
    <div className="agency-theme">
      <Navbar items={navItems} cta={{ label: 'Start Project', variant: 'gradient' }} />
      
      <Hero
        title="Our Work"
        subtitle="Portfolio"
        description="Showcasing our best projects and creative solutions"
        image="https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1920&q=80"
        height="medium"
      />

      <Section title="All Projects" background="white">
        <div className="grid grid-3">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card image={project.image} title={project.title} subtitle={project.category} />
            </motion.div>
          ))}
        </div>
      </Section>

      <Footer
        description="A creative agency dedicated to bringing your vision to life."
        columns={[{ title: 'Services', links: [{ label: 'All Services', path: '/demo/agency/services' }] }]}
        social={[{ platform: 'facebook', url: '#' }, { platform: 'instagram', url: '#' }]}
      />
    </div>
  )
}

export default Portfolio
