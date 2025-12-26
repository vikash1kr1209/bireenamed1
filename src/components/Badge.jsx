
function Badge({ children, variant = 'primary', size = 'md', className = '' }) {
  const baseStyles = 'font-semibold rounded-full text-center inline-block'
  
  const variants = {
    primary: 'bg-primary-100 text-primary-700',
    success: 'bg-secondary-100 text-secondary-700',
    warning: 'bg-yellow-100 text-yellow-700',
    danger: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700',
    gray: 'bg-gray-100 text-gray-700',
  }

  const sizes = {
    sm: 'px-sm py-xs text-xs',
    md: 'px-md py-sm text-sm',
    lg: 'px-lg py-md text-base',
  }

  return (
    <span className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  )
}

export default Badge
