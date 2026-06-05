import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Utensils, 
  Briefcase, 
  Heart, 
  Home, 
  HardHat, 
  Plane, 
  GraduationCap, 
  Scale, 
  Dumbbell, 
  ShoppingBag,
  Smartphone,
  Sparkles,
  Zap,
  Palette,
  Target,
  RefreshCw
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Section from '../components/Section'
import Card from '../components/Card'
import Button from '../components/Button'
import Footer from '../components/Footer'
import './HomePage.css'

const HomePage = () => {
  const demos = [
    {
      id: 'restaurant',
      title: 'Restaurant',
      description: 'Elegant dining experiences with mouth-watering menus',
      icon: Utensils,
      path: '/demo/restaurant',
      color: '#ff6b6b',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80'
    },
    {
      id: 'agency',
      title: 'Creative Agency',
      description: 'Modern portfolio and service showcases',
      icon: Briefcase,
      path: '/demo/agency',
      color: '#4ecdc4',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80'
    },
    {
      id: 'medical',
      title: 'Medical',
      description: 'Healthcare services with trust and professionalism',
      icon: Heart,
      path: '/demo/medical',
      color: '#45b7d1',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80'
    },
    {
      id: 'realestate',
      title: 'Real Estate',
      description: 'Property listings with stunning visuals',
      icon: Home,
      path: '/demo/realestate',
      color: '#f9ca24',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80'
    },
    {
      id: 'construction',
      title: 'Construction',
      description: 'Building projects and contractor services',
      icon: HardHat,
      path: '/demo/construction',
      color: '#f39c12',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80'
    },
    {
      id: 'travel',
      title: 'Travel',
      description: 'Wanderlust-inspiring destinations and tours',
      icon: Plane,
      path: '/demo/travel',
      color: '#6c5ce7',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80'
    },
      {
      id: 'education',
      title: 'Education',
      description: 'Learning platforms and course offerings',
      icon: GraduationCap,
      path: '/demo/education',
      color: '#a29bfe',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80'
    },
    {
      id: 'law',
      title: 'Law Firm',
      description: 'Legal services with authority and expertise',
      icon: Scale,
      path: '/demo/law',
      color: '#2d3436',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80'
    },
    {
      id: 'fitness',
      title: 'Fitness',
      description: 'Gyms and wellness centers that motivate',
      icon: Dumbbell,
      path: '/demo/fitness',
      color: '#00b894',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80'
    },
    {
      id: 'ecommerce',
      title: 'E-commerce',
      description: 'Online stores with seamless shopping',
      icon: ShoppingBag,
      path: '/demo/ecommerce',
      color: '#d63031',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80'
    }
  ]

  const navItems = [
    { label: 'Demos', path: '#demos' },
    { label: 'Features', path: '#features' },
    { label: 'About', path: '#about' },
    { label: 'Contact', path: '#contact' }
  ]

  return (
    <div className="homepage">
      <Navbar 
        items={navItems}
        transparent={true}
        cta={{ label: 'Get Started', variant: 'white' }}
      />

      <Hero
        title="100+ Premium Website Templates"
        subtitle="BeTheme React Framework"
        description="Build stunning websites for any industry with our comprehensive collection of professionally designed, fully responsive templates."
        image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80"
        buttons={[
          { label: 'Explore Demos', variant: 'white', size: 'xl' },
          { label: 'Learn More', variant: 'outline', size: 'xl' }
        ]}
      />

      <Section
        id="demos"
        title="Industry-Specific Demos"
        subtitle="Choose Your Style"
        description="Every industry deserves a website that feels custom-built. Explore our diverse collection of professionally designed templates."
        background="gray"
      >
        <div className="demos-grid">
          {demos.map((demo, index) => (
            <motion.div
              key={demo.id}
              initial={{ opacity: 0, y: 60, scale: 0.9, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.15,
                ease: [0.43, 0.13, 0.23, 0.96]
              }}
            >
              <Link to={demo.path} className="demo-card">
                <div className="demo-card-image">
                  <img src={demo.image} alt={demo.title} />
                  <div className="demo-card-overlay">
                    <demo.icon size={48} className="demo-icon" />
                  </div>
                </div>
                <div className="demo-card-content">
                  <h3 className="demo-card-title">{demo.title}</h3>
                  <p className="demo-card-description">{demo.description}</p>
                  <span className="demo-card-link">View Demo →</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        id="features"
        title="Built for Excellence"
        subtitle="Features"
        description="Everything you need to create stunning, high-performance websites"
        background="white"
      >
        <div className="features-grid">
          {[
            {
              title: 'Fully Responsive',
              description: 'Perfect on all devices, from mobile to desktop',
              icon: <Smartphone size={48} />
            },
            {
              title: 'Modern Animations',
              description: 'Smooth, engaging animations with Framer Motion',
              icon: <Sparkles size={48} />
            },
            {
              title: 'Fast Performance',
              description: 'Optimized for speed and SEO',
              icon: <Zap size={48} />
            },
            {
              title: 'Easy Customization',
              description: 'Component-based architecture for quick edits',
              icon: <Palette size={48} />
            },
            {
              title: 'Professional Design',
              description: 'Industry-specific layouts and styling',
              icon: <Target size={48} />
            },
            {
              title: 'Regular Updates',
              description: 'New templates and features added regularly',
              icon: <RefreshCw size={48} />
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="feature-card"
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.15,
                ease: [0.6, -0.05, 0.01, 0.99]
              }}
              whileHover={{
                scale: 1.05,
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        id="stats"
        title="Trusted by Thousands"
        background="primary"
        padding="lg"
      >
        <div className="stats-grid">
          {[
            { number: '100+', label: 'Templates' },
            { number: '50K+', label: 'Happy Users' },
            { number: '10+', label: 'Industries' },
            { number: '24/7', label: 'Support' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="stat-card"
              initial={{ opacity: 0, scale: 0.5, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                ease: [0.34, 1.56, 0.64, 1]
              }}
              whileHover={{
                scale: 1.1,
                rotate: [0, -5, 5, 0],
                transition: { duration: 0.5 }
              }}
            >
              <h3 className="stat-number">{stat.number}</h3>
              <p className="stat-label">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        id="gallery"
        title="Beautiful Designs"
        subtitle="Showcase"
        description="Every template is crafted with attention to detail and modern design principles"
        background="white"
      >
        <div className="grid grid-2" style={{ gap: '2rem' }}>
          {[
            'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80',
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
            'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80',
            'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80'
          ].map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{ borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
            >
              <img src={img} alt={`Design ${index + 1}`} style={{ width: '100%', display: 'block' }} />
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        id="testimonials"
        title="What Our Customers Say"
        subtitle="Testimonials"
        description="Join thousands of satisfied customers who transformed their business with BeTheme"
        background="gray"
      >
        <div className="testimonials-carousel-container">
          <div className="testimonials-carousel">
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="testimonials-track">
                {[
                  {
                    name: 'Sarah Mitchell',
                    role: 'CEO, TechStart Inc',
                    text: 'BeTheme has completely transformed our online presence. The templates are gorgeous and easy to customize!',
                    image: 'https://i.pravatar.cc/150?img=5'
                  },
                  {
                    name: 'James Anderson',
                    role: 'Creative Director',
                    text: 'The attention to detail in every template is outstanding. Our clients love the modern designs.',
                    image: 'https://i.pravatar.cc/150?img=12'
                  },
                  {
                    name: 'Lisa Wong',
                    role: 'Restaurant Owner',
                    text: 'We launched our restaurant website in days, not weeks. The results exceeded all expectations!',
                    image: 'https://i.pravatar.cc/150?img=9'
                  },
                  {
                    name: 'Michael Roberts',
                    role: 'Real Estate Agent',
                    text: 'My property listings have never looked better. The responsive design works perfectly on all devices.',
                    image: 'https://i.pravatar.cc/150?img=15'
                  },
                  {
                    name: 'Emma Thompson',
                    role: 'Fitness Coach',
                    text: 'The fitness template helped me grow my online coaching business. Highly recommended!',
                    image: 'https://i.pravatar.cc/150?img=20'
                  },
                  {
                    name: 'David Chen',
                    role: 'Law Firm Partner',
                    text: 'Professional, elegant, and exactly what our law firm needed. Client inquiries have tripled!',
                    image: 'https://i.pravatar.cc/150?img=33'
                  }
                ].map((testimonial, index) => (
                  <div
                    key={index}
                    className="testimonial-card-floating"
                  >
                    <div className="testimonial-header">
                      <img src={testimonial.image} alt={testimonial.name} className="testimonial-avatar" />
                      <div className="testimonial-author">
                        <h4>{testimonial.name}</h4>
                        <p>{testimonial.role}</p>
                      </div>
                    </div>
                    <p className="testimonial-text">"{testimonial.text}"</p>
                    <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        id="pricing"
        title="Choose Your Plan"
        subtitle="Pricing"
        description="Flexible pricing options for individuals and businesses"
        background="white"
      >
        <div className="grid grid-3">
          {[
            {
              name: 'Starter',
              price: '$49',
              period: 'one-time',
              features: ['10 Demo Templates', 'Basic Components', 'Documentation', 'Email Support', '6 Months Updates']
            },
            {
              name: 'Professional',
              price: '$99',
              period: 'one-time',
              features: ['50 Demo Templates', 'All Components', 'Priority Support', 'Lifetime Updates', 'PSD Files Included'],
              popular: true
            },
            {
              name: 'Agency',
              price: '$199',
              period: 'one-time',
              features: ['100+ Templates', 'White Label', '24/7 Support', 'Lifetime Updates', 'Unlimited Projects']
            }
          ].map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{
                background: 'white',
                padding: '2.5rem 2rem',
                borderRadius: '1rem',
                boxShadow: plan.popular ? '0 20px 40px rgba(102, 126, 234, 0.3)' : '0 4px 15px rgba(0,0,0,0.1)',
                border: plan.popular ? '2px solid var(--primary-600)' : '1px solid var(--neutral-200)',
                position: 'relative',
                transform: plan.popular ? 'scale(1.05)' : 'scale(1)',
                textAlign: 'center'
              }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute',
                  top: '-12px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--primary-600)',
                  color: 'white',
                  padding: '0.5rem 1.5rem',
                  borderRadius: '999px',
                  fontSize: '0.875rem',
                  fontWeight: '700'
                }}>
                  MOST POPULAR
                </div>
              )}
              <h3 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '1rem' }}>{plan.name}</h3>
              <div style={{ marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--primary-600)' }}>{plan.price}</span>
                <span style={{ fontSize: '1rem', color: 'var(--neutral-600)' }}>/{plan.period}</span>
              </div>
              <ul style={{ listStyle: 'none', marginBottom: '2rem', textAlign: 'left' }}>
                {plan.features.map((feature, i) => (
                  <li key={i} style={{ padding: '0.75rem 0', borderBottom: '1px solid var(--neutral-100)', fontSize: '1rem' }}>
                    ✓ {feature}
                  </li>
                ))}
              </ul>
              <Button variant={plan.popular ? 'primary' : 'outline'} size="lg" fullWidth>
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        id="cta"
        background="gradient"
        padding="xl"
      >
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: '900', marginBottom: '1.5rem', color: 'var(--neutral-900)' }}
          >
            Ready to Build Your Dream Website?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ fontSize: '1.25rem', marginBottom: '2rem', color: 'var(--neutral-700)' }}
          >
            Join thousands of satisfied customers and start creating beautiful websites today
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Button variant="primary" size="xl">Get Started Now</Button>
            <Button variant="outline" size="xl">View All Demos</Button>
          </motion.div>
        </div>
      </Section>

      <Footer
        description="Create stunning websites with our comprehensive React theme framework. Perfect for any industry."
        columns={[
          {
            title: 'Product',
            links: [
              { label: 'Features', path: '#features' },
              { label: 'Demos', path: '#demos' },
              { label: 'Pricing', path: '#pricing' },
              { label: 'Updates', path: '#updates' }
            ]
          },
          {
            title: 'Company',
            links: [
              { label: 'About', path: '#about' },
              { label: 'Blog', path: '#blog' },
              { label: 'Careers', path: '#careers' },
              { label: 'Contact', path: '#contact' }
            ]
          },
          {
            title: 'Resources',
            links: [
              { label: 'Documentation', path: '#docs' },
              { label: 'Support', path: '#support' },
              { label: 'Community', path: '#community' },
              { label: 'License', path: '#license' }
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

export default HomePage
