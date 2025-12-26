
function Select({ 
  label, 
  options = [], 
  value, 
  onChange, 
  placeholder = 'Select an option',
  error = '',
  required = false,
  disabled = false,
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
      <select
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`w-full px-md py-sm border rounded-lg outline-none transition-colors ${
          error
            ? 'border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-200'
            : 'border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100'
        } ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'} ${className}`}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((opt, idx) => (
          <option key={idx} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-red-600 text-sm mt-xs">{error}</p>}
    </div>
  )
}

export default Select
