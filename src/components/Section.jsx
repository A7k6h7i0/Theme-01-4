import { motion } from 'framer-motion'
import './Section.css'

const Section = ({ 
  children,
  title,
  subtitle,
  description,
  background = 'white',
  padding = 'default',
  textAlign = 'center',
  className = '',
  id
}) => {
  const sectionClasses = `
    section 
    section-${padding}
    section-bg-${background}
    ${className}
  `.trim().replace(/\s+/g, ' ')

  const headerClasses = `
    section-header
    section-header-${textAlign}
  `.trim().replace(/\s+/g, ' ')

  return (
    <section className={sectionClasses} id={id}>
      <div className="container">
        {(title || subtitle || description) && (
          <motion.div 
            className={headerClasses}
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ 
              duration: 0.8,
              ease: [0.6, -0.05, 0.01, 0.99]
            }}
          >
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
            {title && <h2 className="section-title">{title}</h2>}
            {description && <p className="section-description">{description}</p>}
          </motion.div>
        )}
        
        <div className="section-content">
          {children}
        </div>
      </div>
    </section>
  )
}

export default Section
