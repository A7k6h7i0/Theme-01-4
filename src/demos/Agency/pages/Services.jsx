import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Footer from '../../../components/Footer'

const Services = () => {
  const navItems = [
    { label: '← All Demos', path: '/' },
    { label: 'Home', path: '/demo/agency' },
    { label: 'Services', path: '/demo/agency/services' },
    { label: 'Portfolio', path: '/demo/agency/portfolio' },
    { label: 'Contact', path: '/demo/agency/contact' }
  ]

  return (
    <div className="agency-theme">
      <Navbar items={navItems} cta={{ label: 'Start Project', variant: 'gradient' }} />
      <Hero
        title="Our Services"
        subtitle="What We Offer"
        description="Comprehensive digital solutions for modern businesses"
        image="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80"
        height="medium"
      />
      <Section title="Digital Excellence" background="white">
        <p style={{ fontSize: '1.25rem', lineHeight: '1.8', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          We offer a full range of creative services including branding, web development, marketing, and more.
        </p>
      </Section>
      <Footer
        description="A creative agency dedicated to bringing your vision to life."
        columns={[{ title: 'Contact', links: [{ label: 'Get in Touch', path: '/demo/agency/contact' }] }]}
        social={[{ platform: 'facebook', url: '#' }]}
      />
    </div>
  )
}

export default Services
