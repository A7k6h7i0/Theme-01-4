import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import Button from './Button'
import './Navbar.css'

const Navbar = ({ 
  logo, 
  items = [], 
  variant = 'default',
  transparent = false,
  sticky = true,
  cta
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    
    if (sticky) {
      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }
  }, [sticky])

  const navClasses = `
    navbar 
    navbar-${variant}
    ${transparent && !isScrolled ? 'navbar-transparent' : 'navbar-solid'}
    ${sticky ? 'navbar-sticky' : ''}
    ${isScrolled ? 'navbar-scrolled' : ''}
  `.trim().replace(/\s+/g, ' ')

  return (
    <motion.nav 
      className={navClasses}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ 
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }}
    >
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-logo">
            {logo || <span className="logo-text">BeTheme</span>}
          </Link>

          <div className="navbar-menu">
            {items.map((item, index) => (
              <div key={index} className="navbar-item">
                {item.dropdown ? (
                  <div className="navbar-dropdown">
                    <button className="navbar-link">
                      {item.label}
                      <ChevronDown size={16} />
                    </button>
                    <div className="navbar-dropdown-menu">
                      {item.dropdown.map((subItem, subIndex) => (
                        <Link 
                          key={subIndex} 
                          to={subItem.path} 
                          className="navbar-dropdown-item"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link to={item.path} className="navbar-link">
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {cta && (
            <div className="navbar-cta">
              <Button variant={cta.variant || 'primary'} size="md">
                {cta.label}
              </Button>
            </div>
          )}

          <button 
            className="navbar-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="navbar-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="navbar-mobile-content">
              {items.map((item, index) => (
                <Link 
                  key={index} 
                  to={item.path} 
                  className="navbar-mobile-link"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              {cta && (
                <Button 
                  variant={cta.variant || 'primary'} 
                  size="md" 
                  fullWidth
                >
                  {cta.label}
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
