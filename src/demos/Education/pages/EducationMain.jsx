import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, Award, Users } from 'lucide-react'
import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Card from '../../../components/Card'
import Footer from '../../../components/Footer'
import './EducationMain.css'

const EducationMain = () => {
  const navItems = [
    { label: '← All Demos', path: '/' },
    { label: 'Home', path: '/demo/education' },
    { label: 'Courses', path: '/demo/education' },
    { label: 'About', path: '/demo/education' },
    { label: 'Contact', path: '/demo/education' }
  ]

  const courses = [
    { title: 'Web Development', description: 'Master modern web technologies', image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80', price: '$299' },
    { title: 'Data Science', description: 'Analytics and machine learning', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80', price: '$399' },
    { title: 'Digital Marketing', description: 'Grow your online presence', image: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800&q=80', price: '$249' }
  ]

  return (
    <div className="education-theme">
      <Navbar items={navItems} cta={{ label: 'Enroll Now', variant: 'primary' }} />
      <Hero
        title="Learn Without Limits"
        subtitle="Online Education Platform"
        description="Access world-class courses from industry experts anytime, anywhere"
        image="https://images.unsplash.com/photo-1513258496099-48168024aec0?w=1920&q=80"
        buttons={[{ label: 'Browse Courses', variant: 'white', size: 'xl' }]}
      />
      <Section title="Featured Courses" subtitle="Popular Programs" background="white">
        <div className="grid grid-3">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card image={course.image} title={course.title} subtitle={course.description} badge={course.price} />
            </motion.div>
          ))}
        </div>
      </Section>
      <Footer
        description="Empowering learners worldwide with quality education."
        columns={[{ title: 'Learn', links: [{ label: 'All Courses', path: '/demo/education' }] }]}
        social={[{ platform: 'facebook', url: '#' }]}
      />
    </div>
  )
}

export default EducationMain
