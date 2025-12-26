import { Download, Plus } from 'lucide-react'
import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import Modal from '../components/Modal'
import Select from '../components/Select'
import Table from '../components/Table'

function BatchManagement() {
  const [showModal, setShowModal] = useState(false)
  const [filterStatus, setFilterStatus] = useState('')

  const batches = [
    { id: 1, medicineName: 'Aspirin 500mg', batchNo: 'ASP-B001-2024', mfgDate: '2024-01-01', expiryDate: '2026-01-01', daysLeft: 641, status: 'ok', mrp: 120, purRate: 80, saleRate: 100 },
    { id: 2, medicineName: 'Paracetamol 650mg', batchNo: 'PAR-B002-2024', mfgDate: '2023-06-15', expiryDate: '2024-06-15', daysLeft: 32, status: '30-day', mrp: 150, purRate: 90, saleRate: 120 },
    { id: 3, medicineName: 'Amoxicillin 250mg', batchNo: 'AMX-B003-2024', mfgDate: '2023-11-01', expiryDate: '2024-05-01', daysLeft: 2, status: '7-day', mrp: 200, purRate: 120, saleRate: 180 },
    { id: 4, medicineName: 'Cough Syrup XYZ', batchNo: 'CSY-B004-2024', mfgDate: '2023-12-01', expiryDate: '2024-01-01', daysLeft: -15, status: 'expired', mrp: 180, purRate: 100, saleRate: 150 },
  ]

  const filteredBatches = filterStatus ? batches.filter(b => b.status === filterStatus) : batches

  const columns = [
    { key: 'medicineName', label: 'Medicine Name' },
    { key: 'batchNo', label: 'Batch No' },
    { key: 'mfgDate', label: 'MFG Date' },
    { key: 'expiryDate', label: 'Expiry Date' },
    { key: 'daysLeft', label: 'Days Left', render: (val, row) => (
      <Badge variant={row.status === 'ok' ? 'success' : row.status === '30-day' ? 'warning' : row.status === '7-day' ? 'danger' : 'gray'}>
        {row.status === 'expired' ? 'Expired' : val + ' days'}
      </Badge>
    )},
    { key: 'mrp', label: 'MRP', render: (val) => `₹${val}` },
    { key: 'purRate', label: 'Purchase Rate', render: (val) => `₹${val}` },
  ]

  return (
    <div className="p-lg space-y-lg">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Batch & Expiry Management</h1>
        <Button variant="primary" icon={Plus} onClick={() => setShowModal(true)}>
          Add Batch
        </Button>
      </div>

      {/* Alert Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
        <Card className="border-l-4 border-red-500 bg-red-50">
          <h3 className="text-sm font-semibold text-red-700 mb-sm">Expired</h3>
          <p className="text-3xl font-bold text-red-600">1</p>
        </Card>
        <Card className="border-l-4 border-orange-500 bg-orange-50">
          <h3 className="text-sm font-semibold text-orange-700 mb-sm">7-Day Alert</h3>
          <p className="text-3xl font-bold text-orange-600">1</p>
        </Card>
        <Card className="border-l-4 border-yellow-500 bg-yellow-50">
          <h3 className="text-sm font-semibold text-yellow-700 mb-sm">30-Day Alert</h3>
          <p className="text-3xl font-bold text-yellow-600">1</p>
        </Card>
        <Card className="border-l-4 border-green-500 bg-green-50">
          <h3 className="text-sm font-semibold text-green-700 mb-sm">OK</h3>
          <p className="text-3xl font-bold text-green-600">1</p>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-md items-end">
          <Select
            label="Filter by Status"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            options={[
              { value: 'expired', label: '🔴 Expired' },
              { value: '7-day', label: '🟠 7-Day Alert' },
              { value: '30-day', label: '🟡 30-Day Alert' },
              { value: 'ok', label: '✅ OK' },
            ]}
            placeholder="All Statuses"
          />
          <Button variant="outline" icon={Download}>Export Report</Button>
        </div>
      </Card>

      {/* Table */}
      <Card>
        <Table
          columns={columns}
          data={filteredBatches}
          actions={[
            { label: 'Edit', handler: (row) => console.log('Edit', row) },
            { label: 'Dispose', handler: (row) => console.log('Dispose', row), className: 'bg-red-100 text-red-600 hover:bg-red-200' },
          ]}
        />
      </Card>

      {/* Add Batch Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add New Batch"
        size="lg"
        footer={[
          <Button key="cancel" variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>,
          <Button key="save" variant="primary">Save Batch</Button>,
        ]}
      >
        <div className="space-y-md">
          <div className="grid grid-cols-2 gap-md">
            <Input label="Medicine Name" required placeholder="Select medicine" />
            <Input label="Batch Number" required placeholder="e.g., ASP-B001-2024" />
          </div>
          <div className="grid grid-cols-2 gap-md">
            <Input label="MFG Date" type="date" required />
            <Input label="Expiry Date" type="date" required />
          </div>
          <div className="grid grid-cols-3 gap-md">
            <Input label="MRP" type="number" required placeholder="Maximum Retail Price" />
            <Input label="Purchase Rate" type="number" required placeholder="Cost price" />
            <Input label="Sale Rate" type="number" required placeholder="Selling price" />
          </div>
          <Input label="Quantity Received" type="number" required placeholder="Units" />
        </div>
      </Modal>
    </div>
  )
}

export default BatchManagement
