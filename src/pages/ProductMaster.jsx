import { Download, Filter, Plus, Search } from 'lucide-react'
import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import Modal from '../components/Modal'
import Select from '../components/Select'
import Table from '../components/Table'

function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [filterCategory, setFilterCategory] = useState('')
  const [medicines, setMedicines] = useState([
    { id: 1, name: 'Aspirin 500mg', salt: 'Acetylsalicylic Acid', hsn: 'HSN1001', category: 'Pain Relief', brand: 'BrandA', packing: '10 Tablets', barcode: 'BAR001', rackNo: 'R-01-A' },
    { id: 2, name: 'Paracetamol 650mg', salt: 'Paracetamol', hsn: 'HSN1002', category: 'Pain Relief', brand: 'BrandB', packing: '20 Tablets', barcode: 'BAR002', rackNo: 'R-02-B' },
    { id: 3, name: 'Amoxicillin 250mg', salt: 'Amoxicillin Trihydrate', hsn: 'HSN1003', category: 'Antibiotics', brand: 'BrandC', packing: '10 Capsules', barcode: 'BAR003', rackNo: 'R-03-C' },
    { id: 4, name: 'Vitamin C 500mg', salt: 'Ascorbic Acid', hsn: 'HSN1004', category: 'Vitamins', brand: 'BrandD', packing: '30 Tablets', barcode: 'BAR004', rackNo: 'R-04-D' },
  ])

  const filteredMedicines = medicines.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         med.salt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         med.brand.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !filterCategory || med.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const categories = ['Pain Relief', 'Antibiotics', 'Vitamins', 'Digestive', 'Cough & Cold', 'Skin Care']

  const columns = [
    { key: 'name', label: 'Medicine Name' },
    { key: 'salt', label: 'Salt Composition' },
    { key: 'hsn', label: 'HSN Code' },
    { key: 'category', label: 'Category', render: (val) => <Badge variant="info" size="sm">{val}</Badge> },
    { key: 'brand', label: 'Brand' },
    { key: 'packing', label: 'Packing' },
    { key: 'barcode', label: 'Barcode' },
    { key: 'rackNo', label: 'Rack No', render: (val) => <Badge variant="primary" size="sm">{val}</Badge> },
  ]

  return (
    <div className="p-lg space-y-lg">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Product / Medicine Master</h1>
        <Button variant="primary" icon={Plus} onClick={() => setShowModal(true)}>
          Add Medicine
        </Button>
      </div>

      {/* Search & Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-md">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Search by name, salt, company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={Search}
            />
          </div>
          <Select
            options={categories.map(cat => ({ value: cat, label: cat }))}
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            placeholder="All Categories"
          />
          <Button variant="outline" icon={Download}>Export</Button>
        </div>
      </Card>

      {/* Results Info */}
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-600">
          Showing {filteredMedicines.length} of {medicines.length} medicines
        </p>
        <Button variant="ghost" size="sm">
          <Filter className="w-4 h-4" />
          More Filters
        </Button>
      </div>

      {/* Table */}
      <Card>
        <Table
          columns={columns}
          data={filteredMedicines}
          actions={[
            { label: 'Edit', handler: (row) => console.log('Edit', row) },
            { label: 'Delete', handler: (row) => console.log('Delete', row), className: 'bg-red-100 text-red-600 hover:bg-red-200' },
          ]}
        />
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add New Medicine"
        size="lg"
        footer={[
          <Button key="cancel" variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>,
          <Button key="save" variant="primary">Save Medicine</Button>,
        ]}
      >
        <div className="space-y-md">
          <div className="grid grid-cols-2 gap-md">
            <Input label="Medicine Name" required placeholder="e.g., Aspirin 500mg" />
            <Input label="Salt Composition" required placeholder="e.g., Acetylsalicylic Acid" />
          </div>
          <div className="grid grid-cols-2 gap-md">
            <Input label="HSN Code" required placeholder="e.g., HSN1001" />
            <Select label="Category" required options={categories.map(cat => ({ value: cat, label: cat }))} />
          </div>
          <div className="grid grid-cols-2 gap-md">
            <Input label="Brand" required placeholder="Brand Name" />
            <Input label="Packing" required placeholder="e.g., 10 Tablets" />
          </div>
          <div className="grid grid-cols-2 gap-md">
            <Input label="Barcode/SKU" placeholder="Optional" />
            <Input label="Rack Number" placeholder="e.g., R-01-A" />
          </div>
          <textarea
            className="w-full p-md border border-gray-300 rounded-lg outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
            placeholder="Description / Notes"
            rows="3"
          />
        </div>
      </Modal>
    </div>
  )
}

export default ProductMaster
