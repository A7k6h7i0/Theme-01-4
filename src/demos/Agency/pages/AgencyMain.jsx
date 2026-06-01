import { motion } from 'framer-motion'
import { Palette, Rocket, TrendingUp, Code, Globe, Zap } from 'lucide-react'
import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Card from '../../../components/Card'
import Button from '../../../components/Button'
import Footer from '../../../components/Footer'
import './AgencyMain.css'

const AgencyMain = () => {
  const navItems = [
    { label: '← All Demos', path: '/' },
    { label: 'Home', path: '/demo/agency' },
    { label: 'Services', path: '/demo/agency/services' },
    { label: 'Portfolio', path: '/demo/agency/portfolio' },
    { label: 'Contact', path: '/demo/agency/contact' }
  ]

  const services = [
    {
      icon: <Palette size={48} />,
      title: 'Brand Design',
      description: 'Create memorable brand identities that stand out'
    },
    {
      icon: <Code size={48} />,
      title: 'Web Development',
      description: 'Build fast, responsive websites and applications'
    },
    {
      icon: <TrendingUp size={48} />,
      title: 'Digital Marketing',
      description: 'Grow your audience and boost conversions'
    },
    {
      icon: <Globe size={48} />,
      title: 'SEO Optimization',
      description: 'Rank higher and attract more organic traffic'
    },
    {
      icon: <Rocket size={48} />,
      title: 'Product Launch',
      description: 'Strategic planning for successful launches'
    },
    {
      icon: <Zap size={48} />,
      title: 'Social Media',
      description: 'Engage audiences across all platforms'
    }
  ]

  const portfolio = [
    {
      title: 'Tech Startup Branding',
      category: 'Brand Identity',
      image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&q=80'
    },
    {
      title: 'E-commerce Platform',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'
    },
    {
      title: 'Fashion Campaign',
      category: 'Marketing',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80'
    },
    {
      title: 'Mobile App Design',
      category: 'UI/UX Design',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80'
    }
  ]

  return (
    <div className="agency-theme">
      <Navbar 
        items={navItems}
        transparent={true}
        cta={{ label: 'Start Project', variant: 'gradient' }}
      />

      <Hero
        title="We Create Digital Excellence"
        subtitle="Creative Agency"
        description="Transform your vision into reality with cutting-edge design and development solutions"
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
        buttons={[
          { label: 'View Our Work', variant: 'white', size: 'xl' },
          { label: 'Get Started', variant: 'gradient', size: 'xl' }
        ]}
      />

      <Section
        title="Our Services"
        subtitle="What We Do"
        description="Comprehensive digital solutions to elevate your brand"
        background="white"
      >
        <div className="grid grid-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="agency-service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="agency-service-icon">{service.icon}</div>
              <h3 className="agency-service-title">{service.title}</h3>
              <p className="agency-service-description">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="Featured Work"
        subtitle="Portfolio"
        description="Check out some of our recent projects"
        background="gray"
      >
        <div className="grid grid-2">
          {portfolio.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                image={project.image}
                title={project.title}
                subtitle={project.category}
                variant="elevated"
              />
            </motion.div>
          ))}
        </div>
        <div className="text-center" style={{ marginTop: '3rem' }}>
          <Button variant="gradient" size="lg">View All Projects</Button>
        </div>
      </Section>

      <Section
        title="Our Process"
        subtitle="How We Work"
        description="A proven methodology that delivers exceptional results"
        background="white"
      >
        <div className="grid grid-4">
          {[
            { number: '01', title: 'Discovery', description: 'We analyze your goals and target audience' },
            { number: '02', title: 'Strategy', description: 'Create a comprehensive action plan' },
            { number: '03', title: 'Execution', description: 'Bring your vision to life with precision' },
            { number: '04', title: 'Launch', description: 'Deploy and monitor for success' }
          ].map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{ textAlign: 'center', padding: '2rem 1rem' }}
            >
              <div style={{ fontSize: '4rem', fontWeight: '900', color: 'var(--agency-primary)', marginBottom: '1rem', opacity: 0.2 }}>
                {step.number}
              </div>
              <h4 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.75rem' }}>{step.title}</h4>
              <p style={{ color: 'var(--neutral-600)' }}>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="Our Team"
        subtitle="Meet the Experts"
        description="Talented professionals dedicated to your success"
        background="gray"
      >
        <div className="grid grid-4">
          {[
            { name: 'Alex Rivera', role: 'Creative Director', image: 'https://i.pravatar.cc/300?img=11' },
            { name: 'Sarah Kim', role: 'Lead Designer', image: 'https://i.pravatar.cc/300?img=45' },
            { name: 'Marcus Chen', role: 'Senior Developer', image: 'https://i.pravatar.cc/300?img=68' },
            { name: 'Emily Watson', role: 'Marketing Head', image: 'https://i.pravatar.cc/300?img=28' }
          ].map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                image={member.image}
                title={member.name}
                subtitle={member.role}
                variant="elevated"
              />
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="Recent Work"
        subtitle="Case Studies"
        description="See how we've helped businesses achieve their goals"
        background="white"
      >
        <div className="grid grid-2" style={{ gap: '3rem' }}>
          {[
            {
              title: 'FinTech Startup Rebrand',
              description: 'Complete brand overhaul and digital presence for a growing fintech company',
              results: '300% increase in user engagement',
              image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80'
            },
            {
              title: 'E-commerce Platform',
              description: 'Custom-built shopping platform with seamless user experience',
              results: '5x sales growth in 6 months',
              image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80'
            }
          ].map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div style={{ borderRadius: '1rem', overflow: 'hidden', marginBottom: '1.5rem', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                <img src={project.image} alt={project.title} style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
              </div>
              <h3 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem' }}>{project.title}</h3>
              <p style={{ fontSize: '1.125rem', color: 'var(--neutral-700)', marginBottom: '1rem', lineHeight: '1.8' }}>{project.description}</p>
              <p style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--agency-primary)' }}>Result: {project.results}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="Client Testimonials"
        subtitle="Success Stories"
        background="gray"
      >
        <div className="grid grid-3">
          {[
            {
              text: 'Working with this agency transformed our business. Their creativity and expertise are unmatched.',
              author: 'Jennifer Lee',
              company: 'TechCorp'
            },
            {
              text: 'The best investment we made. Our brand has never been stronger and our customers love the new website.',
              author: 'Robert Martinez',
              company: 'GrowthLabs'
            },
            {
              text: 'Professional, innovative, and results-driven. They exceeded every expectation.',
              author: 'Sophie Turner',
              company: 'Innovate Inc'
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
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}
            >
              <p style={{ fontSize: '1.125rem', fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: '1.8', color: 'var(--neutral-700)' }}>
                "{testimonial.text}"
              </p>
              <div style={{ fontWeight: '700' }}>{testimonial.author}</div>
              <div style={{ color: 'var(--neutral-600)', fontSize: '0.875rem' }}>{testimonial.company}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="Let's Build Something Great"
        subtitle="Ready to Start?"
        description="Get in touch and let's discuss your next project"
        background="primary"
        padding="lg"
      >
        <div className="text-center">
          <Button variant="white" size="xl">Contact Us Today</Button>
        </div>
      </Section>

      <Footer
        description="A creative agency dedicated to bringing your vision to life through innovative design and development."
        columns={[
          {
            title: 'Services',
            links: [
              { label: 'Brand Design', path: '/demo/agency/services' },
              { label: 'Web Development', path: '/demo/agency/services' },
              { label: 'Marketing', path: '/demo/agency/services' },
              { label: 'SEO', path: '/demo/agency/services' }
            ]
          },
          {
            title: 'Company',
            links: [
              { label: 'About', path: '#' },
              { label: 'Portfolio', path: '/demo/agency/portfolio' },
              { label: 'Blog', path: '#' },
              { label: 'Contact', path: '/demo/agency/contact' }
            ]
          }
        ]}
        social={[
          { platform: 'facebook', url: '#' },
          { platform: 'twitter', url: '#' },
          { platform: 'instagram', url: '#' },
          { platform: 'linkedin', url: '#' }
        ]}
      />
    </div>
  )
}

export default AgencyMain
