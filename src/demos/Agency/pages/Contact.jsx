import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Button from '../../../components/Button'
import Footer from '../../../components/Footer'

const Contact = () => {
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
        title="Let's Work Together"
        subtitle="Contact Us"
        description="Ready to start your next project?"
        image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80"
        height="medium"
      />
      <Section title="Get In Touch" background="white">
        <form style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <input type="text" placeholder="Name" style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid #ddd' }} />
          <input type="email" placeholder="Email" style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid #ddd' }} />
          <textarea placeholder="Project Details" rows="6" style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid #ddd' }}></textarea>
          <Button variant="gradient" size="lg">Send Message</Button>
        </form>
      </Section>
      <Footer description="A creative agency." columns={[]} social={[]} />
    </div>
  )
}

export default Contact
