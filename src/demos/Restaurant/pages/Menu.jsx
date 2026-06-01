import { motion } from 'framer-motion'
import Navbar from '../../../components/Navbar'
import Section from '../../../components/Section'
import Footer from '../../../components/Footer'
import './menu-styles.css'

const Menu = () => {
  const navItems = [
    { label: '← All Demos', path: '/' },
    { label: 'Home', path: '/demo/restaurant' },
    { label: 'Menu', path: '/demo/restaurant/menu' },
    { label: 'About', path: '/demo/restaurant/about' },
    { label: 'Contact', path: '/demo/restaurant/contact' }
  ]

  const menuCategories = [
    {
      name: 'Appetizers',
      items: [
        { name: 'Bruschetta', description: 'Toasted bread with tomatoes and basil', price: '$12' },
        { name: 'Calamari Fritti', description: 'Crispy fried squid with marinara', price: '$16' },
        { name: 'Caprese Salad', description: 'Fresh mozzarella, tomatoes, and basil', price: '$14' }
      ]
    },
    {
      name: 'Main Course',
      items: [
        { name: 'Osso Buco', description: 'Braised veal shanks with risotto', price: '$45' },
        { name: 'Branzino', description: 'Mediterranean sea bass with herbs', price: '$38' },
        { name: 'Bistecca Fiorentina', description: 'Grilled T-bone steak, Italian style', price: '$62' }
      ]
    },
    {
      name: 'Desserts',
      items: [
        { name: 'Tiramisu', description: 'Classic Italian coffee-flavored dessert', price: '$10' },
        { name: 'Panna Cotta', description: 'Vanilla cream with berry compote', price: '$9' },
        { name: 'Cannoli', description: 'Sicilian pastry with sweet ricotta', price: '$8' }
      ]
    }
  ]

  return (
    <div className="restaurant-theme">
      <Navbar 
        items={navItems}
        cta={{ label: 'Reserve Table', variant: 'primary' }}
      />

      <Section
        title="Our Menu"
        subtitle="Delicious Offerings"
        description="Carefully crafted dishes using the finest ingredients"
        background="white"
        padding="xl"
      >
        {menuCategories.map((category, catIndex) => (
          <motion.div
            key={catIndex}
            className="menu-category"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: catIndex * 0.2 }}
          >
            <h2 className="menu-category-title">{category.name}</h2>
            <div className="menu-items">
              {category.items.map((item, itemIndex) => (
                <motion.div
                  key={itemIndex}
                  className="menu-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: itemIndex * 0.1 }}
                >
                  <div className="menu-item-info">
                    <h3 className="menu-item-name">{item.name}</h3>
                    <p className="menu-item-description">{item.description}</p>
                  </div>
                  <span className="menu-item-price">{item.price}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </Section>

      <Footer
        description="Experience fine dining at its best. Join us for an unforgettable culinary journey."
        columns={[
          {
            title: 'Quick Links',
            links: [
              { label: 'Menu', path: '/demo/restaurant/menu' },
              { label: 'About', path: '/demo/restaurant/about' },
              { label: 'Contact', path: '/demo/restaurant/contact' }
            ]
          }
        ]}
        social={[
          { platform: 'facebook', url: '#' },
          { platform: 'instagram', url: '#' }
        ]}
      />
    </div>
  )
}

export default Menu
