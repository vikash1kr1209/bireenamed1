import { Download, Plus } from 'lucide-react'
import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import Modal from '../components/Modal'
import Select from '../components/Select'
import Table from '../components/Table'

function SalesBilling() {
  const [showBillingModal, setShowBillingModal] = useState(false)
  const [billItems, setBillItems] = useState([
    { id: 1, name: 'Aspirin 500mg', qty: 2, rate: 120, amount: 240, batch: 'ASP-B001' },
  ])
  const [billTotal, setBillTotal] = useState(240)

  const sales = [
    { id: 'INV-001', date: '2024-01-10', customer: 'Walk-in', items: 3, amount: 1250, gst: 225, total: 1475, status: 'paid', printFormat: 'Thermal' },
    { id: 'INV-002', date: '2024-01-11', customer: 'Mr. Sharma', items: 5, amount: 2500, gst: 450, total: 2950, status: 'paid', printFormat: 'A4' },
  ]

  const columns = [
    { key: 'id', label: 'Invoice No' },
    { key: 'date', label: 'Date' },
    { key: 'customer', label: 'Customer' },
    { key: 'items', label: 'Items' },
    { key: 'amount', label: 'Amount', render: (val) => `₹${val}` },
    { key: 'gst', label: 'GST', render: (val) => `₹${val}` },
    { key: 'total', label: 'Total', render: (val) => `₹${val}` },
    { key: 'status', label: 'Status', render: (val) => <Badge variant={val === 'paid' ? 'success' : 'warning'} size="sm">{val}</Badge> },
  ]

  const addBillItem = () => {
    setBillItems([...billItems, { id: billItems.length + 1, name: '', qty: 1, rate: 0, amount: 0, batch: '' }])
  }

  const removeBillItem = (id) => {
    setBillItems(billItems.filter(item => item.id !== id))
  }

  return (
    <div className="p-lg space-y-lg">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Sales & Billing</h1>
        <Button variant="primary" icon={Plus} onClick={() => setShowBillingModal(true)}>
          New Sale
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Today's Sales</p>
          <h3 className="text-3xl font-bold text-primary-600">₹24,580</h3>
          <p className="text-xs text-gray-500 mt-sm">12 invoices</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Monthly Sales</p>
          <h3 className="text-3xl font-bold text-primary-600">₹524,580</h3>
          <p className="text-xs text-gray-500 mt-sm">+8% vs last month</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Avg. Bill Value</p>
          <h3 className="text-3xl font-bold text-secondary-600">₹2,050</h3>
          <p className="text-xs text-gray-500 mt-sm">128 transactions</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Pending Returns</p>
          <h3 className="text-3xl font-bold text-orange-600">3</h3>
          <p className="text-xs text-gray-500 mt-sm">₹5,200 value</p>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-md items-end">
          <div className="flex-1">
            <Input type="text" placeholder="Search invoice or customer..." />
          </div>
          <Input type="date" placeholder="From Date" />
          <Input type="date" placeholder="To Date" />
          <Button variant="outline" icon={Download}>Export</Button>
        </div>
      </Card>

      {/* Table */}
      <Card>
        <Table
          columns={columns}
          data={sales}
          actions={[
            { label: 'View', handler: (row) => console.log('View', row) },
            { label: 'Print', handler: (row) => console.log('Print', row) },
            { label: 'Return', handler: (row) => console.log('Return', row), className: 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200' },
          ]}
        />
      </Card>

      {/* Billing Modal */}
      <Modal
        isOpen={showBillingModal}
        onClose={() => setShowBillingModal(false)}
        title="New Sale / Billing"
        size="2xl"
        footer={[
          <Button key="close" variant="ghost" onClick={() => setShowBillingModal(false)}>Close</Button>,
          <Button key="save" variant="primary">Complete Sale</Button>,
        ]}
      >
        <div className="space-y-md">
          {/* Bill Header */}
          <div className="bg-primary-50 p-md rounded-lg border border-primary-200">
            <div className="grid grid-cols-2 gap-md mb-md">
              <Input label="Customer Name" placeholder="Walk-in / Select customer" />
              <Input label="Mobile" placeholder="Optional" />
            </div>
            <div className="grid grid-cols-2 gap-md">
              <Select label="Print Format" options={[
                { value: 'thermal', label: '🖨️ Thermal (80mm)' },
                { value: 'a4', label: '📄 A4 GST Invoice' },
                { value: 'dot', label: '🖥️ Dot Matrix' },
              ]} />
              <Input label="Bill No." value="INV-00125" disabled />
            </div>
          </div>

          {/* Bill Items */}
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="bg-gray-50 px-md py-sm grid grid-cols-5 gap-sm font-semibold text-sm text-gray-700 border-b border-gray-200">
              <div>Medicine</div>
              <div className="text-center">Batch</div>
              <div className="text-center">Qty</div>
              <div className="text-right">Rate</div>
              <div className="text-right">Amount</div>
            </div>
            <div className="divide-y divide-gray-200">
              {billItems.map(item => (
                <div key={item.id} className="px-md py-md grid grid-cols-5 gap-sm items-center text-sm">
                  <input type="text" placeholder="Medicine" value={item.name} className="border border-gray-300 rounded px-sm py-xs outline-none" />
                  <input type="text" placeholder="Batch" value={item.batch} className="border border-gray-300 rounded px-sm py-xs outline-none text-center text-xs" />
                  <input type="number" placeholder="1" value={item.qty} className="border border-gray-300 rounded px-sm py-xs outline-none text-center" />
                  <input type="number" placeholder="0" value={item.rate} className="border border-gray-300 rounded px-sm py-xs outline-none text-right" />
                  <div className="text-right font-semibold">{item.amount}</div>
                </div>
              ))}
            </div>
          </div>

          <Button variant="outline" size="sm" onClick={addBillItem} className="w-full">+ Add Item</Button>

          {/* Bill Summary */}
          <div className="bg-gray-50 p-md rounded-lg border border-gray-200 space-y-sm">
            <div className="flex justify-between text-sm">
              <span>Subtotal:</span>
              <span className="font-semibold">₹{billTotal}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>GST (5%):</span>
              <span className="font-semibold">₹{Math.round(billTotal * 0.05)}</span>
            </div>
            <div className="border-t border-gray-300 pt-sm flex justify-between text-lg font-bold">
              <span>Total:</span>
              <span className="text-primary-600">₹{Math.round(billTotal * 1.05)}</span>
            </div>
          </div>

          {/* Payment Method */}
          <Select label="Payment Method" options={[
            { value: 'cash', label: 'Cash' },
            { value: 'card', label: 'Card' },
            { value: 'upi', label: 'UPI' },
            { value: 'credit', label: 'Credit' },
          ]} />
        </div>
      </Modal>
    </div>
  )
}

export default SalesBilling
