import { motion } from 'framer-motion'
import { Scale, Briefcase, Shield, FileText } from 'lucide-react'
import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Button from '../../../components/Button'
import Footer from '../../../components/Footer'
import './LawMain.css'

const LawMain = () => {
  const navItems = [
    { label: '← All Demos', path: '/' },
    { label: 'Home', path: '/demo/law' },
    { label: 'Practice Areas', path: '/demo/law' },
    { label: 'Attorneys', path: '/demo/law' },
    { label: 'Contact', path: '/demo/law' }
  ]

  const services = [
    { icon: <Scale size={48} />, title: 'Corporate Law', description: 'Business and commercial legal services' },
    { icon: <Briefcase size={48} />, title: 'Civil Litigation', description: 'Courtroom representation and advocacy' },
    { icon: <Shield size={48} />, title: 'Criminal Defense', description: 'Protecting your rights and freedom' }
  ]

  return (
    <div className="law-theme">
      <Navbar items={navItems} cta={{ label: 'Free Consultation', variant: 'primary' }} />
      <Hero
        title="Justice Through Excellence"
        subtitle="Premier Law Firm"
        description="Experienced attorneys dedicated to protecting your interests"
        image="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80"
        buttons={[{ label: 'Schedule Consultation', variant: 'white', size: 'xl' }]}
      />
      <Section title="Practice Areas" subtitle="Legal Services" background="white">
        <div className="grid grid-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="law-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="law-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>
      <Section background="dark" title="Need Legal Advice?" padding="lg">
        <div className="text-center">
          <Button variant="white" size="xl">Call +1 (555) LAW-FIRM</Button>
        </div>
      </Section>
      <Footer
        description="Trusted legal counsel for over 25 years."
        columns={[{ title: 'Services', links: [{ label: 'All Practice Areas', path: '/demo/law' }] }]}
        social={[{ platform: 'linkedin', url: '#' }]}
      />
    </div>
  )
}

export default LawMain
