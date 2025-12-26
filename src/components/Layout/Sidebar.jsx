import { Pill } from 'lucide-react'

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊', section: 'main' },
  { id: 'sales-billing', label: 'Sales & Billing', icon: '🧾', section: 'operations' },
  { id: 'product-master', label: 'Product Master', icon: '💊', section: 'operations' },
  { id: 'batch-management', label: 'Batch & Expiry', icon: '📅', section: 'operations' },
  { id: 'stock-inventory', label: 'Stock & Inventory', icon: '📦', section: 'operations' },
  { id: 'purchase-management', label: 'Purchase', icon: '🛒', section: 'operations' },
  { id: 'rack-management', label: 'Rack Management', icon: '🗄️', section: 'operations' },
  { id: 'customer-doctor', label: 'Customers & Doctors', icon: '👥', section: 'management' },
  { id: 'supplier-vendor', label: 'Suppliers', icon: '🏢', section: 'management' },
  { id: 'gst-accounting', label: 'GST & Accounting', icon: '📈', section: 'reports' },
  { id: 'notifications', label: 'Notifications', icon: '🔔', section: 'system' },
]

function Sidebar({ isOpen, onToggle, onNavigate, currentPage }) {
  const sections = {
    main: 'Main',
    operations: 'Operations',
    management: 'Management',
    reports: 'Reports & Analysis',
    system: 'System',
  }

  return (
    <>
      {/* Sidebar */}
      <div
        className={`${
          isOpen ? 'w-64' : 'w-0'
        } bg-gradient-to-b from-primary-700 to-primary-800 text-white transition-all duration-300 overflow-hidden flex flex-col shadow-lg`}
      >
        {/* Header */}
        <div className="p-lg border-b border-primary-600 flex items-center gap-sm">
          <div className="bg-white rounded-lg p-xs">
            <Pill className="w-6 h-6 text-primary-700" />
          </div>
          <div className="flex-1">
            <h1 className="font-bold text-lg">Bireena</h1>
            <p className="text-xs text-primary-200">Medico</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-md px-sm space-y-xs">
          {Object.entries(sections).map(([key, label]) => {
            const itemsInSection = menuItems.filter(item => item.section === key)
            if (itemsInSection.length === 0) return null

            return (
              <div key={key}>
                <p className="text-xs font-semibold text-primary-300 uppercase tracking-wide px-md py-sm mb-xs">
                  {label}
                </p>
                {itemsInSection.map(item => (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`w-full text-left px-md py-sm rounded-lg transition-all duration-200 flex items-center gap-sm ${
                      currentPage === item.id
                        ? 'bg-white text-primary-700 shadow-md font-semibold'
                        : 'text-primary-100 hover:bg-primary-600'
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-sm">{item.label}</span>
                  </button>
                ))}
              </div>
            )
          })}
        </nav>

        {/* Footer Info */}
        <div className="border-t border-primary-600 p-md text-xs text-primary-200 text-center">
          <p className="font-semibold mb-xs">v1.0</p>
          <p>© 2024 Bireena Info Tech</p>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden"
          onClick={onToggle}
        />
      )}
    </>
  )
}

export default Sidebar
