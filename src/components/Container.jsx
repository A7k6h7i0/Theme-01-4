import './Container.css'

const Container = ({ children, fluid = false, className = '' }) => {
  const containerClass = fluid ? 'container-fluid' : 'container'
  
  return (
    <div className={`${containerClass} ${className}`.trim()}>
      {children}
    </div>
  )
}

export default Container
