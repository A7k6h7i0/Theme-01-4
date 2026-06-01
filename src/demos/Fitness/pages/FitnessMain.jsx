import { motion } from 'framer-motion'
import { Dumbbell, Heart, Zap, Trophy } from 'lucide-react'
import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Card from '../../../components/Card'
import Button from '../../../components/Button'
import Footer from '../../../components/Footer'
import './FitnessMain.css'

const FitnessMain = () => {
  const navItems = [
    { label: '← All Demos', path: '/' },
    { label: 'Home', path: '/demo/fitness' },
    { label: 'Classes', path: '/demo/fitness' },
    { label: 'Trainers', path: '/demo/fitness' },
    { label: 'Contact', path: '/demo/fitness' }
  ]

  const programs = [
    { title: 'Strength Training', description: 'Build muscle and power', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80' },
    { title: 'Cardio Classes', description: 'Heart-pumping workouts', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80' },
    { title: 'Yoga & Flexibility', description: 'Mind and body wellness', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80' }
  ]

  return (
    <div className="fitness-theme">
      <Navbar items={navItems} cta={{ label: 'Join Now', variant: 'primary' }} />
      <Hero
        title="Transform Your Body"
        subtitle="Elite Fitness Club"
        description="State-of-the-art equipment and expert trainers to help you reach your goals"
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
        buttons={[{ label: 'Start Free Trial', variant: 'white', size: 'xl' }]}
      />
      <Section title="Our Programs" subtitle="Train With Us" background="white">
        <div className="grid grid-3">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card image={program.image} title={program.title} subtitle={program.description} />
            </motion.div>
          ))}
        </div>
      </Section>
      <Section background="primary" title="Ready to Start?" padding="lg">
        <div className="text-center">
          <Button variant="white" size="xl">Get 7-Day Free Trial</Button>
        </div>
      </Section>
      <Footer
        description="Your journey to a healthier lifestyle starts here."
        columns={[{ title: 'Programs', links: [{ label: 'All Classes', path: '/demo/fitness' }] }]}
        social={[{ platform: 'facebook', url: '#' }, { platform: 'instagram', url: '#' }]}
      />
    </div>
  )
}

export default FitnessMain
