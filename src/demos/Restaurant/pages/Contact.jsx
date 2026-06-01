import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Button from '../../../components/Button'
import Footer from '../../../components/Footer'

const Contact = () => {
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
        title="Get In Touch"
        subtitle="Contact Us"
        description="We'd love to hear from you"
        image="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1920&q=80"
        height="medium"
      />

      <Section title="Send Us a Message" background="white">
        <form style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <input type="text" placeholder="Your Name" style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid #ddd', fontSize: '1rem' }} />
          <input type="email" placeholder="Your Email" style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid #ddd', fontSize: '1rem' }} />
          <textarea placeholder="Your Message" rows="6" style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid #ddd', fontSize: '1rem' }}></textarea>
          <Button variant="primary" size="lg">Send Message</Button>
        </form>
      </Section>

      <Footer
        description="Experience fine dining at its best."
        columns={[{ title: 'Quick Links', links: [{ label: 'Menu', path: '/demo/restaurant/menu' }] }]}
        social={[{ platform: 'facebook', url: '#' }, { platform: 'instagram', url: '#' }]}
      />
    </div>
  )
}

export default Contact
