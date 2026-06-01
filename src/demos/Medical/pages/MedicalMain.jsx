import { motion } from 'framer-motion'
import { Activity, Heart, Users, Clock, Shield, Award } from 'lucide-react'
import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Card from '../../../components/Card'
import Button from '../../../components/Button'
import Footer from '../../../components/Footer'
import './MedicalMain.css'

const MedicalMain = () => {
  const navItems = [
    { label: '← All Demos', path: '/' },
    { label: 'Home', path: '/demo/medical' },
    { label: 'Services', path: '/demo/medical' },
    { label: 'Doctors', path: '/demo/medical' },
    { label: 'Contact', path: '/demo/medical' }
  ]

  const services = [
    { icon: <Heart size={48} />, title: 'Cardiology', description: 'Expert heart care and treatment' },
    { icon: <Activity size={48} />, title: 'Orthopedics', description: 'Bone and joint specialists' },
    { icon: <Users size={48} />, title: 'Pediatrics', description: 'Comprehensive child healthcare' }
  ]

  return (
    <div className="medical-theme">
      <Navbar items={navItems} cta={{ label: 'Book Appointment', variant: 'primary' }} />
      <Hero
        title="Your Health, Our Priority"
        subtitle="Welcome to HealthCare Plus"
        description="Providing exceptional medical care with compassion and expertise"
        image="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&q=80"
        buttons={[{ label: 'Book Appointment', variant: 'white', size: 'xl' }]}
      />
      <Section title="Our Services" subtitle="Medical Excellence" background="white">
        <div className="grid grid-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="medical-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="medical-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>
      <Section
        title="Our Departments"
        subtitle="Specialized Care"
        description="Comprehensive medical services under one roof"
        background="gray"
      >
        <div className="grid grid-2">
          {[
            {
              title: 'Emergency Medicine',
              description: '24/7 emergency care with state-of-the-art trauma facilities',
              image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=600&q=80'
            },
            {
              title: 'Diagnostic Imaging',
              description: 'Advanced MRI, CT, and X-ray technology for accurate diagnosis',
              image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&q=80'
            },
            {
              title: 'Surgery Center',
              description: 'Modern operating rooms with minimally invasive techniques',
              image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80'
            },
            {
              title: 'Maternity Ward',
              description: 'Comfortable, family-centered birthing and postnatal care',
              image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80'
            }
          ].map((dept, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card image={dept.image} title={dept.title} subtitle={dept.description} variant="elevated" />
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="Meet Our Doctors"
        subtitle="Expert Physicians"
        description="Board-certified specialists committed to your health"
        background="white"
      >
        <div className="grid grid-4">
          {[
            { name: 'Dr. Sarah Johnson', specialty: 'Cardiology', image: 'https://i.pravatar.cc/300?img=47' },
            { name: 'Dr. Michael Chen', specialty: 'Orthopedics', image: 'https://i.pravatar.cc/300?img=12' },
            { name: 'Dr. Emily Parker', specialty: 'Pediatrics', image: 'https://i.pravatar.cc/300?img=23' },
            { name: 'Dr. James Wilson', specialty: 'General Surgery', image: 'https://i.pravatar.cc/300?img=33' }
          ].map((doctor, index) => (
            <motion.div
              key={index}
              className="medical-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <img src={doctor.image} alt={doctor.name} style={{ width: '100%', borderRadius: '1rem 1rem 0 0' }} />
              <div style={{ padding: '1.5rem', textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem' }}>{doctor.name}</h3>
                <p style={{ color: 'var(--medical-primary)', fontWeight: '600' }}>{doctor.specialty}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="Why Choose Us"
        subtitle="Quality Healthcare"
        background="gray"
      >
        <div className="grid grid-3">
          {[
            { icon: <Shield size={48} />, title: 'Accredited Facility', description: 'Fully accredited with highest safety standards' },
            { icon: <Award size={48} />, title: 'Award Winning', description: 'Recognized for excellence in patient care' },
            { icon: <Clock size={48} />, title: '24/7 Availability', description: 'Round-the-clock emergency services' },
            { icon: <Users size={48} />, title: 'Expert Staff', description: 'Highly trained medical professionals' },
            { icon: <Activity size={48} />, title: 'Advanced Technology', description: 'State-of-the-art medical equipment' },
            { icon: <Heart size={48} />, title: 'Patient-Centered', description: 'Compassionate, personalized care' }
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="medical-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="medical-icon">{feature.icon}</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem' }}>{feature.title}</h3>
              <p style={{ color: 'var(--neutral-600)' }}>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="Patient Testimonials"
        subtitle="Real Stories"
        description="Hear from patients who trusted us with their care"
        background="white"
      >
        <div className="grid grid-3">
          {[
            {
              text: 'The care I received was exceptional. The staff made me feel comfortable throughout my entire stay.',
              author: 'Maria Rodriguez',
              treatment: 'Surgery Patient'
            },
            {
              text: 'Quick emergency response and excellent follow-up care. I cannot thank the team enough.',
              author: 'John Smith',
              treatment: 'Emergency Care'
            },
            {
              text: 'From my first appointment to recovery, everything was handled with professionalism and compassion.',
              author: 'Linda Chen',
              treatment: 'Cardiology Patient'
            }
          ].map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '1rem',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                border: '1px solid var(--neutral-200)'
              }}
            >
              <p style={{ fontSize: '1rem', fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: '1.8', color: 'var(--neutral-700)' }}>
                "{testimonial.text}"
              </p>
              <div style={{ fontWeight: '700' }}>{testimonial.author}</div>
              <div style={{ color: 'var(--neutral-600)', fontSize: '0.875rem' }}>{testimonial.treatment}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section background="primary" title="24/7 Emergency Care" padding="lg">
        <div className="text-center">
          <Button variant="white" size="xl">Call Emergency: +1 (555) 911-9111</Button>
        </div>
      </Section>

      <Footer
        description="Quality healthcare you can trust. Available 24/7 for emergencies."
        columns={[{ title: 'Services', links: [{ label: 'All Services', path: '/demo/medical' }] }]}
        social={[{ platform: 'facebook', url: '#' }]}
      />
    </div>
  )
}

export default MedicalMain
