import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Footer from '../../../components/Footer'

const About = () => {
  const navItems = [
    { label: '← All Demos', path: '/' },
    { label: 'Home', path: '/demo/restaurant' },
    { label: 'Menu', path: '/demo/restaurant/menu' },
    { label: 'About', path: '/demo/restaurant/about' },
    { label: 'Contact', path: '/demo/restaurant/contact' }
  ]

  return (
    <div className="restaurant-theme">
      <Navbar items={navItems} cta={{ label: 'Reserve Table', variant: 'primary' }} />
      
      <Hero
        title="Our Story"
        subtitle="About Us"
        description="A passion for food and dedication to excellence"
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
        height="medium"
      />

      <Section
        title="From Humble Beginnings"
        background="white"
      >
        <p style={{ fontSize: '1.25rem', lineHeight: '1.8', color: 'var(--neutral-700)', maxWidth: '800px', margin: '0 auto' }}>
          Founded in 2010, Bella Cucina has been serving exceptional Italian cuisine with a modern twist. 
          Our journey began with a simple mission: to bring authentic flavors and warm hospitality to every guest.
        </p>
      </Section>

      <Footer
        description="Experience fine dining at its best."
        columns={[{ title: 'Quick Links', links: [{ label: 'Menu', path: '/demo/restaurant/menu' }] }]}
        social={[{ platform: 'facebook', url: '#' }, { platform: 'instagram', url: '#' }]}
      />
    </div>
  )
}

export default About
