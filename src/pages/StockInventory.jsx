import { AlertCircle, Download, Plus } from 'lucide-react'
import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import Table from '../components/Table'

function StockInventory() {
  const [filterStatus, setFilterStatus] = useState('all')

  const inventory = [
    { id: 1, medicineName: 'Aspirin 500mg', currentStock: 450, minimumStock: 100, batchNo: 'ASP-B001', status: 'ok', value: 45000, location: 'R-01-A', damaged: 0 },
    { id: 2, medicineName: 'Paracetamol 650mg', currentStock: 89, minimumStock: 100, batchNo: 'PAR-B002', status: 'warning', value: 10680, location: 'R-02-B', damaged: 5 },
    { id: 3, medicineName: 'Amoxicillin 250mg', currentStock: 200, minimumStock: 100, batchNo: 'AMX-B003', status: 'ok', value: 36000, location: 'R-03-C', damaged: 0 },
    { id: 4, medicineName: 'Cough Syrup XYZ', currentStock: 30, minimumStock: 50, batchNo: 'CSY-B004', status: 'critical', value: 4500, location: 'R-04-D', damaged: 2 },
  ]

  const columns = [
    { key: 'medicineName', label: 'Medicine Name' },
    { key: 'currentStock', label: 'Current Stock' },
    { key: 'minimumStock', label: 'Minimum Stock' },
    { key: 'status', label: 'Status', render: (val) => (
      <Badge variant={val === 'ok' ? 'success' : val === 'warning' ? 'warning' : 'danger'} size="sm">
        {val === 'ok' ? '✅ OK' : val === 'warning' ? '⚠️ Low Stock' : '🔴 Critical'}
      </Badge>
    )},
    { key: 'batchNo', label: 'Batch No' },
    { key: 'location', label: 'Rack Location' },
    { key: 'damaged', label: 'Damaged/Return' },
    { key: 'value', label: 'Stock Value', render: (val) => `₹${val.toLocaleString()}` },
  ]

  return (
    <div className="p-lg space-y-lg">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Stock & Inventory Management</h1>
        <Button variant="primary" icon={Plus}>Add Stock</Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Total Stock Value</p>
          <h3 className="text-3xl font-bold text-gray-900">₹96,180</h3>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Low Stock Items</p>
          <h3 className="text-3xl font-bold text-yellow-600">2</h3>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Critical Items</p>
          <h3 className="text-3xl font-bold text-red-600">1</h3>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Damaged/Returned</p>
          <h3 className="text-3xl font-bold text-orange-600">7 Units</h3>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-md">
          <Input type="text" placeholder="Search medicine name..." />
          <select className="px-md py-sm border border-gray-300 rounded-lg outline-none focus:border-primary-500">
            <option>All Status</option>
            <option>OK</option>
            <option>Low Stock</option>
            <option>Critical</option>
          </select>
          <Button variant="outline" icon={Download}>Export</Button>
        </div>
      </Card>

      {/* Table */}
      <Card>
        <Table
          columns={columns}
          data={inventory}
          actions={[
            { label: 'Adjust', handler: (row) => console.log('Adjust', row) },
            { label: 'Reorder', handler: (row) => console.log('Reorder', row) },
          ]}
        />
      </Card>

      {/* Reorder Suggestions */}
      <Card header={<h3 className="font-bold text-gray-900 flex items-center gap-sm"><AlertCircle className="w-5 h-5 text-orange-500" />Reorder Suggestions</h3>}>
        <div className="space-y-sm">
          {[
            { name: 'Cough Syrup XYZ', current: 30, suggested: 70, estCost: '₹6,000' },
            { name: 'Paracetamol 650mg', current: 89, suggested: 150, estCost: '₹7,200' },
          ].map((item, idx) => (
            <div key={idx} className="flex justify-between items-center p-md bg-orange-50 rounded-lg border border-orange-200">
              <div>
                <p className="font-semibold text-gray-900">{item.name}</p>
                <p className="text-sm text-gray-600">Current: {item.current} | Suggested: {item.suggested}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-orange-600">{item.estCost}</p>
                <Button variant="primary" size="sm">Create PO</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default StockInventory
