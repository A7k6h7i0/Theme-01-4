import { motion } from 'framer-motion'
import { Star, Clock, MapPin, Phone, ChefHat, Award, Users } from 'lucide-react'
import Navbar from '../../../components/Navbar'
import Hero from '../../../components/Hero'
import Section from '../../../components/Section'
import Card from '../../../components/Card'
import Button from '../../../components/Button'
import Footer from '../../../components/Footer'
import './RestaurantMain.css'

const RestaurantMain = () => {
  const navItems = [
    { label: '← All Demos', path: '/' },
    { label: 'Home', path: '/demo/restaurant' },
    { label: 'Menu', path: '/demo/restaurant/menu' },
    { label: 'About', path: '/demo/restaurant/about' },
    { label: 'Contact', path: '/demo/restaurant/contact' }
  ]

  const specialties = [
    {
      title: 'Italian Pasta',
      description: 'Handmade pasta with authentic Italian recipes',
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80',
      price: '$24'
    },
    {
      title: 'Grilled Salmon',
      description: 'Fresh Atlantic salmon with seasonal vegetables',
      image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=800&q=80',
      price: '$32'
    },
    {
      title: 'Wagyu Steak',
      description: 'Premium Japanese beef cooked to perfection',
      image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80',
      price: '$58'
    },
    {
      title: 'Lobster Risotto',
      description: 'Creamy risotto with fresh Maine lobster',
      image: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=800&q=80',
      price: '$42'
    }
  ]

  const reviews = [
    {
      name: 'Sarah Johnson',
      rating: 5,
      text: 'Absolutely phenomenal dining experience! The ambiance is perfect and the food is exceptional.',
      image: 'https://i.pravatar.cc/150?img=1'
    },
    {
      name: 'Michael Chen',
      rating: 5,
      text: 'Best restaurant in town! The chef is a true artist and every dish is a masterpiece.',
      image: 'https://i.pravatar.cc/150?img=2'
    },
    {
      name: 'Emily Davis',
      rating: 5,
      text: 'Outstanding service and incredible flavors. This place never disappoints!',
      image: 'https://i.pravatar.cc/150?img=3'
    }
  ]

  return (
    <div className="restaurant-theme">
      <Navbar 
        items={navItems}
        transparent={true}
        cta={{ label: 'Reserve Table', variant: 'primary' }}
      />

      <Hero
        title="Exquisite Dining Experience"
        subtitle="Welcome to Bella Cucina"
        description="Indulge in an unforgettable culinary journey with our chef's signature dishes and finest wines"
        image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
        height="default"
        buttons={[
          { label: 'View Menu', variant: 'white', size: 'xl' },
          { label: 'Book Now', variant: 'outline', size: 'xl' }
        ]}
      />

      <Section
        title="Our Specialties"
        subtitle="Featured Dishes"
        description="Experience the finest flavors crafted by our award-winning chefs"
        background="white"
      >
        <div className="grid grid-3">
          {specialties.map((dish, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60, scale: 0.8, rotateY: -20 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.15,
                ease: [0.43, 0.13, 0.23, 0.96]
              }}
              whileHover={{
                scale: 1.05,
                y: -15,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
            >
              <Card
                image={dish.image}
                title={dish.title}
                subtitle={dish.description}
                badge={dish.price}
                variant="elevated"
              />
            </motion.div>
          ))}
        </div>
        <div className="text-center" style={{ marginTop: '3rem' }}>
          <Button variant="primary" size="lg">View Full Menu</Button>
        </div>
      </Section>

      <Section
        background="dark"
        padding="lg"
      >
        <div className="restaurant-features">
          {[
            {
              icon: <ChefHat size={48} />,
              title: 'Master Chefs',
              description: 'Award-winning culinary experts'
            },
            {
              icon: <Award size={48} />,
              title: 'Michelin Rated',
              description: 'Recognized for excellence'
            },
            {
              icon: <Users size={48} />,
              title: 'Private Events',
              description: 'Exclusive dining experiences'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="restaurant-feature"
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                ease: [0.34, 1.56, 0.64, 1]
              }}
              whileHover={{
                scale: 1.1,
                rotate: [0, -3, 3, 0],
                transition: { duration: 0.4 }
              }}
            >
              <div className="restaurant-feature-icon">{feature.icon}</div>
              <h3 className="restaurant-feature-title">{feature.title}</h3>
              <p className="restaurant-feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="What Our Guests Say"
        subtitle="Reviews"
        description="Hear from our satisfied diners"
        background="gray"
      >
        <div className="grid grid-3">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              className="review-card"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.15,
                ease: [0.6, -0.05, 0.01, 0.99]
              }}
              whileHover={{
                y: -10,
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
                transition: { duration: 0.3 }
              }}
            >
              <div className="review-rating">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="#fbbf24" color="#fbbf24" />
                ))}
              </div>
              <p className="review-text">"{review.text}"</p>
              <div className="review-author">
                <img src={review.image} alt={review.name} />
                <span>{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="Our Chef's Story"
        subtitle="Meet Our Team"
        description="Passionate culinary artists dedicated to creating extraordinary dining experiences"
        background="white"
      >
        <div className="grid grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img 
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80" 
              alt="Chef" 
              style={{ width: '100%', borderRadius: '1rem', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem' }}>Chef Marco Bellini</h3>
            <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--neutral-700)', marginBottom: '1rem' }}>
              With over 20 years of culinary experience across Italy, France, and New York, Chef Marco brings authentic Mediterranean flavors to every dish.
            </p>
            <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--neutral-700)' }}>
              Trained in Milan's finest restaurants and holder of a Michelin star, Chef Marco's passion for food is matched only by his dedication to using the freshest, locally-sourced ingredients.
            </p>
          </motion.div>
        </div>
      </Section>

      <Section
        background="dark"
        padding="xl"
      >
        <div style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto' }}>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '900', marginBottom: '1.5rem', color: 'white' }}
          >
            "Food is not just eating energy. It's an experience."
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.8)' }}
          >
            - Chef Marco Bellini
          </motion.p>
        </div>
      </Section>

      <Section
        title="Signature Drinks"
        subtitle="Bar & Cocktails"
        description="Expertly crafted cocktails and an extensive wine selection"
        background="gray"
      >
        <div className="grid grid-4">
          {[
            { name: 'Italian Spritz', price: '$14', image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&q=80' },
            { name: 'Negroni', price: '$16', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&q=80' },
            { name: 'Bellini', price: '$15', image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&q=80' },
            { name: 'Limoncello', price: '$12', image: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?w=400&q=80' }
          ].map((drink, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{ textAlign: 'center' }}
            >
              <div style={{ borderRadius: '1rem', overflow: 'hidden', marginBottom: '1rem', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                <img src={drink.image} alt={drink.name} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
              </div>
              <h4 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem' }}>{drink.name}</h4>
              <p style={{ fontSize: '1.125rem', color: 'var(--primary-600)', fontWeight: '700' }}>{drink.price}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="Photo Gallery"
        subtitle="Ambiance"
        description="Experience the elegant atmosphere of Bella Cucina"
        background="white"
      >
        <div className="grid grid-3" style={{ gap: '1.5rem' }}>
          {[
            'https://images.unsplash.com/photo-1592861956120-e524fc739696?w=600&q=80',
            'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=600&q=80',
            'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=600&q=80',
            'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&q=80',
            'https://images.unsplash.com/photo-1587899897387-091ebd01a6b2?w=600&q=80',
            'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80'
          ].map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{ borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', cursor: 'pointer' }}
              whileHover={{ scale: 1.05 }}
            >
              <img src={img} alt={`Gallery ${index + 1}`} style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block' }} />
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        title="Private Events & Catering"
        subtitle="Host Your Event"
        description="Perfect venue for weddings, corporate events, and special celebrations"
        background="gray"
      >
        <div className="grid grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1.5rem' }}>Make Your Event Unforgettable</h3>
            <ul style={{ listStyle: 'none', fontSize: '1.125rem', lineHeight: '2.5' }}>
              <li>✓ Seating for up to 150 guests</li>
              <li>✓ Customizable menus</li>
              <li>✓ Professional event planning</li>
              <li>✓ Full bar service</li>
              <li>✓ Audio/Visual equipment</li>
              <li>✓ Dedicated event coordinator</li>
            </ul>
            <div style={{ marginTop: '2rem' }}>
              <Button variant="primary" size="lg">Request Event Quote</Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img 
              src="https://images.unsplash.com/photo-1519167758481-83f29da8c6b5?w=800&q=80" 
              alt="Private Events" 
              style={{ width: '100%', borderRadius: '1rem', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
            />
          </motion.div>
        </div>
      </Section>

      <Section
        title="Visit Us Today"
        subtitle="Location & Hours"
        background="white"
      >
        <div className="restaurant-info">
          <motion.div
            className="restaurant-info-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <MapPin size={32} color="#ff6b6b" />
            <h3>Address</h3>
            <p>123 Gourmet Street<br />Culinary District, NY 10001</p>
          </motion.div>

          <motion.div
            className="restaurant-info-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Clock size={32} color="#ff6b6b" />
            <h3>Hours</h3>
            <p>Mon-Fri: 11:00 AM - 11:00 PM<br />Sat-Sun: 10:00 AM - 12:00 AM</p>
          </motion.div>

          <motion.div
            className="restaurant-info-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Phone size={32} color="#ff6b6b" />
            <h3>Reservations</h3>
            <p>+1 (555) 123-4567<br />reservations@bellacucina.com</p>
          </motion.div>
        </div>
      </Section>

      <Section
        background="primary"
        padding="xl"
      >
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '900', marginBottom: '1.5rem', color: 'white' }}
          >
            Reserve Your Table Today
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ fontSize: '1.25rem', marginBottom: '2rem', color: 'rgba(255,255,255,0.9)' }}
          >
            Experience exceptional dining in an elegant atmosphere
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button variant="white" size="xl">Book a Table</Button>
          </motion.div>
        </div>
      </Section>

      <Footer
        description="Experience fine dining at its best. Join us for an unforgettable culinary journey."
        columns={[
          {
            title: 'Quick Links',
            links: [
              { label: '← View All Demos', path: '/' },
              { label: 'Menu', path: '/demo/restaurant/menu' },
              { label: 'About', path: '/demo/restaurant/about' },
              { label: 'Reservations', path: '/demo/restaurant/contact' },
              { label: 'Private Events', path: '#' }
            ]
          },
          {
            title: 'Info',
            links: [
              { label: 'Hours', path: '#' },
              { label: 'Location', path: '#' },
              { label: 'Careers', path: '#' },
              { label: 'Contact', path: '/demo/restaurant/contact' }
            ]
          }
        ]}
        social={[
          { platform: 'facebook', url: '#' },
          { platform: 'instagram', url: '#' },
          { platform: 'twitter', url: '#' }
        ]}
      />
    </div>
  )
}

export default RestaurantMain
