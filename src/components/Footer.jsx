import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'
import './Footer.css'

const Footer = ({ 
  variant = 'default',
  logo,
  description,
  columns = [],
  social = [],
  copyright
}) => {
  const socialIcons = {
    facebook: FaFacebook,
    twitter: FaTwitter,
    instagram: FaInstagram,
    linkedin: FaLinkedin
  }

  return (
    <footer className={`footer footer-${variant}`}>
      <div className="container">
        <div className="footer-content">
          <motion.div 
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="footer-logo">
              {logo || <span className="logo-text">BeTheme</span>}
            </div>
            {description && <p className="footer-description">{description}</p>}
            {social.length > 0 && (
              <div className="footer-social">
                {social.map((item, index) => {
                  const Icon = socialIcons[item.platform]
                  return (
                    <a 
                      key={index}
                      href={item.url}
                      className="footer-social-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.platform}
                    >
                      {Icon && <Icon size={20} />}
                    </a>
                  )
                })}
              </div>
            )}
          </motion.div>

          {columns.map((column, index) => (
            <motion.div 
              key={index}
              className="footer-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h4 className="footer-column-title">{column.title}</h4>
              <ul className="footer-links">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link to={link.path} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            {copyright || `© ${new Date().getFullYear()} BeTheme. All rights reserved.`}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
