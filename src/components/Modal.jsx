
function Modal({ isOpen, onClose, title, children, footer, size = 'md' }) {
  if (!isOpen) return null

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div
        className={`bg-white rounded-xl shadow-xl ${sizes[size]} w-full mx-lg`}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        {title && (
          <div className="border-b border-gray-200 px-lg py-md flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">{title}</h3>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
            >
              ×
            </button>
          </div>
        )}

        {/* Content */}
        <div className="px-lg py-md max-h-[70vh] overflow-y-auto">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="border-t border-gray-200 px-lg py-md bg-gray-50 flex justify-end gap-sm">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

export default Modal
