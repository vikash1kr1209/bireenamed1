
function Input({ 
  label, 
  type = 'text', 
  placeholder = '', 
  value, 
  onChange, 
  error = '', 
  required = false,
  disabled = false,
  icon: Icon,
  className = '',
  ...props 
}) {
  return (
    <div className="mb-md">
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-sm">
          {label}
          {required && <span className="text-red-500 ml-xs">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && <Icon className="absolute left-md top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`w-full px-md py-sm border rounded-lg outline-none transition-colors ${
            Icon ? 'pl-xl' : ''
          } ${
            error
              ? 'border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-200'
              : 'border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100'
          } ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'} ${className}`}
          {...props}
        />
      </div>
      {error && <p className="text-red-600 text-sm mt-xs">{error}</p>}
    </div>
  )
}

export default Input
