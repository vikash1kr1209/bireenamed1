import { useState } from 'react'
import Sidebar from './components/Layout/Sidebar'
import TopBar from './components/Layout/TopBar'
import BatchManagement from './pages/BatchManagement'
import CustomerDoctor from './pages/CustomerDoctor'
import Dashboard from './pages/Dashboard'
import GSTAccounting from './pages/GSTAccounting'
import Notifications from './pages/Notifications'
import ProductMaster from './pages/ProductMaster'
import PurchaseManagement from './pages/PurchaseManagement'
import RackManagement from './pages/RackManagement'
import SalesBilling from './pages/SalesBilling'
import StockInventory from './pages/StockInventory'
import SupplierVendor from './pages/SupplierVendor'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [currentPage, setCurrentPage] = useState('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'product-master':
        return <ProductMaster />
      case 'batch-management':
        return <BatchManagement />
      case 'stock-inventory':
        return <StockInventory />
      case 'purchase-management':
        return <PurchaseManagement />
      case 'sales-billing':
        return <SalesBilling />
      case 'rack-management':
        return <RackManagement />
      case 'customer-doctor':
        return <CustomerDoctor />
      case 'supplier-vendor':
        return <SupplierVendor />
      case 'gst-accounting':
        return <GSTAccounting />
      case 'notifications':
        return <Notifications />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onNavigate={setCurrentPage}
        currentPage={currentPage}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <TopBar 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          currentPage={currentPage}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {renderPage()}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 px-lg py-md text-center text-sm text-gray-600 no-print">
          <p>© 2024 Bireena Medico | Bireena Info Tech | Pharmacy Management Software v1.0</p>
        </footer>
      </div>
    </div>
  )
}

export default App
