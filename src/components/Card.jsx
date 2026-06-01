import { motion } from 'framer-motion'
import './Card.css'

const Card = ({ 
  children, 
  variant = 'default',
  hover = true,
  image,
  title,
  subtitle,
  badge,
  className = '',
  onClick,
  ...props 
}) => {
  const cardClasses = `
    card 
    card-${variant}
    ${hover ? 'card-hover' : ''}
    ${className}
  `.trim().replace(/\s+/g, ' ')

  return (
    <motion.div
      className={cardClasses}
      onClick={onClick}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.6,
        ease: [0.43, 0.13, 0.23, 0.96]
      }}
      whileHover={hover ? { 
        y: -15, 
        scale: 1.03,
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)',
        transition: { duration: 0.3 }
      } : {}}
      {...props}
    >
      {image && (
        <div className="card-image">
          <img src={image} alt={title || 'Card image'} />
          {badge && <div className="card-badge">{badge}</div>}
        </div>
      )}
      <div className="card-content">
        {title && <h3 className="card-title">{title}</h3>}
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
        {children}
      </div>
    </motion.div>
  )
}

export default Card
