import { Bell, LogOut, Menu, Search, User } from 'lucide-react'
import { useState } from 'react'

function TopBar({ onMenuClick, currentPage }) {
  const [showUserMenu, setShowUserMenu] = useState(false)

  const getPageTitle = () => {
    const titles = {
      'dashboard': 'Dashboard',
      'sales-billing': 'Sales & Billing',
      'product-master': 'Product Master',
      'batch-management': 'Batch & Expiry Management',
      'stock-inventory': 'Stock & Inventory',
      'purchase-management': 'Purchase Management',
      'rack-management': 'Rack Management',
      'customer-doctor': 'Customers & Doctors',
      'supplier-vendor': 'Suppliers & Vendors',
      'gst-accounting': 'GST & Accounting',
      'notifications': 'Notifications',
    }
    return titles[currentPage] || 'Dashboard'
  }

  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm no-print">
      <div className="flex items-center justify-between px-lg py-md">
        {/* Left Section */}
        <div className="flex items-center gap-lg flex-1">
          <button
            onClick={onMenuClick}
            className="p-sm hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
          >
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
          <h2 className="text-xl font-bold text-gray-900">{getPageTitle()}</h2>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-lg">
          {/* Search Bar */}
          <div className="hidden md:flex items-center gap-sm bg-gray-50 rounded-lg px-md py-sm border border-gray-200 flex-1 max-w-xs">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search medicines, batches..."
              className="bg-transparent text-sm text-gray-700 outline-none placeholder-gray-400 w-full"
            />
          </div>

          {/* Notifications */}
          <div className="relative">
            <button className="p-sm hover:bg-gray-100 rounded-lg transition-colors relative">
              <Bell className="w-6 h-6 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-sm p-sm hover:bg-gray-100 rounded-lg transition-colors"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                VK
              </div>
              <span className="hidden sm:inline text-sm font-medium text-gray-700">Vikas</span>
            </button>

            {/* User Menu Dropdown */}
            {showUserMenu && (
              <div className="absolute right-0 mt-sm bg-white border border-gray-200 rounded-lg shadow-lg py-md w-48">
                <button className="w-full text-left px-lg py-sm hover:bg-gray-50 flex items-center gap-sm text-gray-700 transition-colors">
                  <User className="w-4 h-4" />
                  <span className="text-sm">My Profile</span>
                </button>
                <button className="w-full text-left px-lg py-sm hover:bg-gray-50 flex items-center gap-sm text-gray-700 transition-colors">
                  <span className="text-sm">Settings</span>
                </button>
                <div className="border-t border-gray-200 my-sm"></div>
                <button className="w-full text-left px-lg py-sm hover:bg-gray-50 flex items-center gap-sm text-red-600 transition-colors">
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm">Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopBar
