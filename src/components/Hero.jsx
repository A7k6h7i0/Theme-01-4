import { motion } from 'framer-motion'
import Button from './Button'
import './Hero.css'

const Hero = ({ 
  title,
  subtitle,
  description,
  image,
  video,
  buttons = [],
  variant = 'default',
  height = 'default',
  overlay = true,
  textAlign = 'center',
  animation = true
}) => {
  const heroClasses = `
    hero 
    hero-${variant}
    hero-${height}
    hero-${textAlign}
    ${overlay ? 'hero-overlay' : ''}
  `.trim().replace(/\s+/g, ' ')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  return (
    <section className={heroClasses}>
      {image && (
        <div className="hero-background">
          <img src={image} alt="Hero background" />
        </div>
      )}
      
      {video && (
        <div className="hero-background">
          <video autoPlay loop muted playsInline>
            <source src={video} type="video/mp4" />
          </video>
        </div>
      )}

      <div className="hero-content">
        <div className="container">
          <motion.div 
            className="hero-text"
            variants={animation ? containerVariants : {}}
            initial={animation ? "hidden" : {}}
            animate={animation ? "visible" : {}}
          >
            {subtitle && (
              <motion.p 
                className="hero-subtitle"
                variants={itemVariants}
              >
                {subtitle}
              </motion.p>
            )}
            
            {title && (
              <motion.h1 
                className="hero-title"
                variants={itemVariants}
              >
                {title}
              </motion.h1>
            )}
            
            {description && (
              <motion.p 
                className="hero-description"
                variants={itemVariants}
              >
                {description}
              </motion.p>
            )}
            
            {buttons.length > 0 && (
              <motion.div 
                className="hero-buttons"
                variants={itemVariants}
              >
                {buttons.map((btn, index) => (
                  <Button 
                    key={index}
                    variant={btn.variant || 'primary'}
                    size={btn.size || 'lg'}
                    onClick={btn.onClick}
                  >
                    {btn.label}
                  </Button>
                ))}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <motion.div
          className="scroll-arrow"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ↓
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
