import { DollarSign, Plus } from 'lucide-react'
import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import Modal from '../components/Modal'
import Table from '../components/Table'

function SupplierVendor() {
  const [showModal, setShowModal] = useState(false)

  const suppliers = [
    { id: 1, name: 'ABC Pharma Ltd', city: 'Delhi', phone: '9876543210', totalPurchases: '₹125,000', pendingAmount: '₹25,000', status: 'active' },
    { id: 2, name: 'XYZ Medical', city: 'Mumbai', phone: '9876543211', totalPurchases: '₹85,000', pendingAmount: '₹10,000', status: 'active' },
    { id: 3, name: 'Health Care Supplies', city: 'Bangalore', phone: '9876543212', totalPurchases: '₹156,000', pendingAmount: '₹0', status: 'active' },
  ]

  const columns = [
    { key: 'name', label: 'Supplier Name' },
    { key: 'city', label: 'City' },
    { key: 'phone', label: 'Phone', render: (val) => <span>{val}</span> },
    { key: 'totalPurchases', label: 'Total Purchases' },
    { key: 'pendingAmount', label: 'Pending Amount', render: (val) => <Badge variant={val === '₹0' ? 'success' : 'warning'} size="sm">{val}</Badge> },
    { key: 'status', label: 'Status', render: (val) => <Badge variant="success" size="sm">{val}</Badge> },
  ]

  return (
    <div className="p-lg space-y-lg">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Suppliers & Vendors</h1>
        <Button variant="primary" icon={Plus} onClick={() => setShowModal(true)}>
          Add Supplier
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Total Suppliers</p>
          <h3 className="text-3xl font-bold text-gray-900">{suppliers.length}</h3>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Total Outstanding</p>
          <h3 className="text-3xl font-bold text-orange-600">₹35,000</h3>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Total Purchases (YTD)</p>
          <h3 className="text-3xl font-bold text-primary-600">₹366,000</h3>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Avg Payment Days</p>
          <h3 className="text-3xl font-bold text-secondary-600">45 days</h3>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <Input type="text" placeholder="Search supplier..." />
      </Card>

      {/* Table */}
      <Card>
        <Table
          columns={columns}
          data={suppliers}
          actions={[
            { label: 'View Ledger', handler: (row) => console.log(row) },
            { label: 'Contact', handler: (row) => console.log(row) },
          ]}
        />
      </Card>

      {/* Outstanding Payables */}
      <Card header={<h3 className="font-bold text-gray-900 flex items-center gap-sm"><DollarSign className="w-5 h-5" />Outstanding Payables</h3>}>
        <div className="space-y-sm">
          {suppliers.filter(s => s.pendingAmount !== '₹0').map(supplier => (
            <div key={supplier.id} className="flex justify-between items-center p-md bg-orange-50 rounded-lg border border-orange-200">
              <div>
                <p className="font-semibold text-gray-900">{supplier.name}</p>
                <p className="text-sm text-gray-600">{supplier.city}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-orange-600">{supplier.pendingAmount}</p>
                <Button variant="primary" size="sm">Pay Now</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add New Supplier"
        footer={[
          <Button key="cancel" variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>,
          <Button key="save" variant="primary">Save Supplier</Button>,
        ]}
      >
        <div className="space-y-md">
          <Input label="Supplier Name" required placeholder="Business name" />
          <Input label="Contact Person" placeholder="Name" />
          <Input label="Phone" required placeholder="10-digit number" />
          <Input label="Email" type="email" placeholder="Optional" />
          <Input label="City" placeholder="Location" />
          <Input label="GST Number" placeholder="GST ID" />
          <textarea placeholder="Address" rows="3" className="w-full p-md border border-gray-300 rounded-lg outline-none focus:border-primary-500" />
        </div>
      </Modal>
    </div>
  )
}

export default SupplierVendor
