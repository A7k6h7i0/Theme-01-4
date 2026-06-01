import './Badge.css'

const Badge = ({ 
  children, 
  variant = 'primary',
  size = 'md',
  className = ''
}) => {
  const badgeClasses = `
    badge 
    badge-${variant}
    badge-${size}
    ${className}
  `.trim().replace(/\s+/g, ' ')

  return (
    <span className={badgeClasses}>
      {children}
    </span>
  )
}

export default Badge
