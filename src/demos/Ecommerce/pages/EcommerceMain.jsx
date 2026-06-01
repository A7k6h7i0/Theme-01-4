import { motion } from 'framer-motion'
import { ShoppingBag, Truck, CreditCard, Star } from 'lucide-react'
import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Card from '../../../components/Card'
import Button from '../../../components/Button'
import Footer from '../../../components/Footer'
import './EcommerceMain.css'

const EcommerceMain = () => {
  const navItems = [
    { label: '← All Demos', path: '/' },
    { label: 'Home', path: '/demo/ecommerce' },
    { label: 'Shop', path: '/demo/ecommerce' },
    { label: 'About', path: '/demo/ecommerce' },
    { label: 'Contact', path: '/demo/ecommerce' }
  ]

  const products = [
    { title: 'Premium Headphones', description: 'Wireless noise cancelling', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80', price: '$299' },
    { title: 'Smart Watch', description: 'Fitness tracking & notifications', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80', price: '$399' },
    { title: 'Designer Backpack', description: 'Stylish and functional', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80', price: '$149' },
    { title: 'Running Shoes', description: 'Comfort and performance', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80', price: '$179' }
  ]

  return (
    <div className="ecommerce-theme">
      <Navbar items={navItems} cta={{ label: 'Cart (0)', variant: 'primary' }} />
      <Hero
        title="Shop Premium Products"
        subtitle="Your Online Store"
        description="Discover quality products with fast shipping and great prices"
        image="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1920&q=80"
        buttons={[{ label: 'Shop Now', variant: 'white', size: 'xl' }]}
      />
      <Section title="Featured Products" subtitle="Best Sellers" background="white">
        <div className="grid grid-4">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card image={product.image} title={product.title} subtitle={product.description} badge={product.price} />
            </motion.div>
          ))}
        </div>
      </Section>
      <Section
        title="Shop by Category"
        subtitle="Browse Collections"
        background="white"
      >
        <div className="grid grid-4">
          {[
            { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80' },
            { name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80' },
            { name: 'Home & Living', image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&q=80' },
            { name: 'Sports', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80' }
          ].map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{ cursor: 'pointer' }}
            >
              <div style={{ borderRadius: '1rem', overflow: 'hidden', marginBottom: '1rem', position: 'relative', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                <img src={category.image} alt={category.name} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                  padding: '2rem 1rem 1rem',
                  color: 'white'
                }}>
                  <h4 style={{ fontSize: '1.5rem', fontWeight: '700' }}>{category.name}</h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="New Arrivals"
        subtitle="Latest Products"
        description="Check out our newest additions"
        background="gray"
      >
        <div className="grid grid-4">
          {[
            { title: 'Wireless Earbuds', price: '$89', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80', badge: 'NEW' },
            { title: 'Leather Wallet', price: '$45', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80', badge: 'NEW' },
            { title: 'Sunglasses', price: '$129', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80', badge: 'NEW' },
            { title: 'Canvas Sneakers', price: '$65', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&q=80', badge: 'NEW' }
          ].map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card image={product.image} title={product.title} subtitle={product.price} badge={product.badge} />
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="Why Shop With Us"
        subtitle="Our Promise"
        background="white"
      >
        <div className="grid grid-3">
          {[
            { icon: <Truck size={48} />, title: 'Free Shipping', description: 'On orders over $50' },
            { icon: <CreditCard size={48} />, title: 'Secure Payment', description: 'Safe and encrypted transactions' },
            { icon: <Star size={48} />, title: 'Quality Guarantee', description: '100% satisfaction or money back' },
            { icon: <ShoppingBag size={48} />, title: 'Easy Returns', description: '30-day hassle-free returns' }
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="ecommerce-feature"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="ecommerce-feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="Customer Reviews"
        subtitle="What People Say"
        background="gray"
      >
        <div className="grid grid-3">
          {[
            {
              rating: 5,
              text: 'Amazing quality and fast delivery! Will definitely shop here again.',
              author: 'Jessica Brown',
              verified: true
            },
            {
              rating: 5,
              text: 'Best online shopping experience. Great customer service!',
              author: 'Mike Johnson',
              verified: true
            },
            {
              rating: 5,
              text: 'Love the product quality and the website is so easy to use.',
              author: 'Anna Lee',
              verified: true
            }
          ].map((review, index) => (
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
              <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem', color: '#fbbf24' }}>
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="#fbbf24" />
                ))}
              </div>
              <p style={{ fontSize: '1rem', marginBottom: '1rem', lineHeight: '1.6', color: 'var(--neutral-700)' }}>
                "{review.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ fontWeight: '700' }}>{review.author}</div>
                {review.verified && <span style={{ fontSize: '0.75rem', background: 'var(--success)', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }}>✓ Verified</span>}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section background="primary" padding="xl">
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '900', marginBottom: '1.5rem', color: 'white' }}
          >
            Start Shopping Today
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ fontSize: '1.25rem', marginBottom: '2rem', color: 'rgba(255,255,255,0.9)' }}
          >
            Discover amazing products with free shipping on orders over $50
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button variant="white" size="xl">Browse All Products</Button>
          </motion.div>
        </div>
      </Section>

      <Footer
        description="Your trusted online shopping destination."
        columns={[{ title: 'Shop', links: [{ label: 'All Products', path: '/demo/ecommerce' }] }]}
        social={[{ platform: 'facebook', url: '#' }, { platform: 'instagram', url: '#' }]}
      />
    </div>
  )
}

export default EcommerceMain
