import { AlertCircle, Plus } from 'lucide-react'
import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import Modal from '../components/Modal'
import Select from '../components/Select'
import Table from '../components/Table'

function PurchaseManagement() {
  const [showModal, setShowModal] = useState(false)

  const purchases = [
    { id: 'PO-001', supplier: 'ABC Pharma Ltd', date: '2024-01-08', items: 12, amount: 45000, gst: 8100, total: 53100, status: 'delivered', grn: 'GRN-001' },
    { id: 'PO-002', supplier: 'XYZ Medical', date: '2024-01-10', items: 8, amount: 32000, gst: 5760, total: 37760, status: 'pending', grn: 'GRN-002' },
  ]

  const columns = [
    { key: 'id', label: 'PO No' },
    { key: 'supplier', label: 'Supplier' },
    { key: 'date', label: 'Date' },
    { key: 'items', label: 'Items' },
    { key: 'amount', label: 'Amount', render: (val) => `₹${val}` },
    { key: 'gst', label: 'GST', render: (val) => `₹${val}` },
    { key: 'total', label: 'Total', render: (val) => `₹${val}` },
    { key: 'status', label: 'Status', render: (val) => <Badge variant={val === 'delivered' ? 'success' : 'warning'} size="sm">{val}</Badge> },
  ]

  return (
    <div className="p-lg space-y-lg">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Purchase Management</h1>
        <Button variant="primary" icon={Plus} onClick={() => setShowModal(true)}>
          New Purchase Order
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Total Purchases (This Month)</p>
          <h3 className="text-3xl font-bold text-primary-600">₹524,580</h3>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Pending POs</p>
          <h3 className="text-3xl font-bold text-orange-600">3</h3>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Total GST Paid</p>
          <h3 className="text-3xl font-bold text-secondary-600">₹89,420</h3>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Avg Delivery Days</p>
          <h3 className="text-3xl font-bold text-purple-600">3.2 days</h3>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-md items-end">
          <Input type="text" placeholder="Search supplier or PO no..." />
          <Select placeholder="Status" options={[
            { value: 'pending', label: 'Pending' },
            { value: 'delivered', label: 'Delivered' },
          ]} />
          <Input type="date" placeholder="From" />
          <Input type="date" placeholder="To" />
        </div>
      </Card>

      {/* Table */}
      <Card>
        <Table columns={columns} data={purchases} actions={[
          { label: 'View', handler: (row) => console.log(row) },
          { label: 'GRN', handler: (row) => console.log(row) },
        ]} />
      </Card>

      {/* Purchase Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Create Purchase Order"
        size="xl"
        footer={[
          <Button key="cancel" variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>,
          <Button key="save" variant="primary">Save PO</Button>,
        ]}
      >
        <div className="space-y-md">
          <div className="grid grid-cols-2 gap-md">
            <Input label="Supplier" required placeholder="Select supplier" />
            <Input label="Invoice No" required placeholder="Supplier invoice no" />
          </div>
          <div className="grid grid-cols-2 gap-md">
            <Input label="Invoice Date" type="date" required />
            <Input label="Expected Delivery" type="date" required />
          </div>
          <Select label="Items to Add" required placeholder="Select medicines" />
          <div className="bg-blue-50 p-md rounded-lg border border-blue-200 text-sm text-blue-700">
            <p className="font-semibold mb-sm flex items-center gap-sm"><AlertCircle className="w-4 h-4" />GST Breakup</p>
            <div className="space-y-xs text-xs">
              <div className="flex justify-between"><span>Subtotal:</span><span>₹0</span></div>
              <div className="flex justify-between"><span>CGST (5%):</span><span>₹0</span></div>
              <div className="flex justify-between"><span>SGST (5%):</span><span>₹0</span></div>
              <div className="flex justify-between font-bold border-t border-blue-300 pt-xs mt-xs"><span>Total:</span><span>₹0</span></div>
            </div>
          </div>
          <textarea placeholder="Notes / Special Instructions" rows="3" className="w-full p-md border border-gray-300 rounded-lg outline-none focus:border-primary-500" />
        </div>
      </Modal>
    </div>
  )
}

export default PurchaseManagement
