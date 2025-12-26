
function Card({ children, className = '', header, footer, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl shadow-base hover:shadow-md transition-shadow border border-gray-100 overflow-hidden ${className}`}
    >
      {header && (
        <div className="border-b border-gray-100 px-lg py-md">
          {header}
        </div>
      )}
      <div className="px-lg py-md">
        {children}
      </div>
      {footer && (
        <div className="border-t border-gray-100 px-lg py-md bg-gray-50">
          {footer}
        </div>
      )}
    </div>
  )
}

export default Card
