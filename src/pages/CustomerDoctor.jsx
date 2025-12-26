import { Plus } from 'lucide-react'
import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import Modal from '../components/Modal'
import Table from '../components/Table'

function CustomerDoctor() {
  const [showModal, setShowModal] = useState(false)
  const [activeTab, setActiveTab] = useState('customers')

  const customers = [
    { id: 1, name: 'Mr. Rajesh Sharma', phone: '9876543210', email: 'rajesh@email.com', loyaltyPoints: 2500, totalPurchases: '₹25,000', status: 'active' },
    { id: 2, name: 'Mrs. Priya Singh', phone: '9876543211', email: 'priya@email.com', loyaltyPoints: 1800, totalPurchases: '₹18,000', status: 'active' },
  ]

  const doctors = [
    { id: 1, name: 'Dr. Amit Kumar', specialty: 'General Medicine', phone: '9876543220', referrals: 45, status: 'active' },
    { id: 2, name: 'Dr. Neha Verma', specialty: 'Pediatrics', phone: '9876543221', referrals: 32, status: 'active' },
  ]

  const customerColumns = [
    { key: 'name', label: 'Name' },
    { key: 'phone', label: 'Phone' },
    { key: 'email', label: 'Email' },
    { key: 'loyaltyPoints', label: 'Loyalty Points', render: (val) => `${val} pts` },
    { key: 'totalPurchases', label: 'Total Purchases' },
    { key: 'status', label: 'Status', render: (val) => <Badge variant="success" size="sm">{val}</Badge> },
  ]

  const doctorColumns = [
    { key: 'name', label: 'Doctor Name' },
    { key: 'specialty', label: 'Specialty' },
    { key: 'phone', label: 'Phone' },
    { key: 'referrals', label: 'Referrals' },
    { key: 'status', label: 'Status', render: (val) => <Badge variant="success" size="sm">{val}</Badge> },
  ]

  return (
    <div className="p-lg space-y-lg">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Customers & Doctors</h1>
        <Button variant="primary" icon={Plus} onClick={() => setShowModal(true)}>
          Add {activeTab === 'customers' ? 'Customer' : 'Doctor'}
        </Button>
      </div>

      {/* Tabs */}
      <Card>
        <div className="flex gap-md border-b border-gray-200 -mx-lg -mt-md px-lg pt-md">
          <button
            onClick={() => setActiveTab('customers')}
            className={`pb-md px-lg font-semibold border-b-2 transition-colors ${
              activeTab === 'customers'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            👥 Customers ({customers.length})
          </button>
          <button
            onClick={() => setActiveTab('doctors')}
            className={`pb-md px-lg font-semibold border-b-2 transition-colors ${
              activeTab === 'doctors'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            🏥 Doctors ({doctors.length})
          </button>
        </div>
      </Card>

      {/* Search */}
      <Card>
        <Input type="text" placeholder={`Search ${activeTab}...`} />
      </Card>

      {/* Table */}
      {activeTab === 'customers' && (
        <Card>
          <Table
            columns={customerColumns}
            data={customers}
            actions={[
              { label: 'View', handler: (row) => console.log(row) },
              { label: 'Loyalty', handler: (row) => console.log(row) },
            ]}
          />
        </Card>
      )}

      {activeTab === 'doctors' && (
        <Card>
          <Table
            columns={doctorColumns}
            data={doctors}
            actions={[
              { label: 'View', handler: (row) => console.log(row) },
            ]}
          />
        </Card>
      )}

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={`Add New ${activeTab === 'customers' ? 'Customer' : 'Doctor'}`}
        footer={[
          <Button key="cancel" variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>,
          <Button key="save" variant="primary">Save</Button>,
        ]}
      >
        <div className="space-y-md">
          {activeTab === 'customers' ? (
            <>
              <Input label="Name" required placeholder="Full name" />
              <Input label="Phone" required placeholder="10-digit phone" />
              <Input label="Email" type="email" placeholder="Optional" />
              <Input label="Address" placeholder="Optional" />
              <label className="flex items-center gap-sm">
                <input type="checkbox" className="w-4 h-4" />
                <span className="text-sm font-medium">Enable Loyalty Points</span>
              </label>
            </>
          ) : (
            <>
              <Input label="Doctor Name" required placeholder="Full name" />
              <Input label="Specialty" placeholder="e.g., General Medicine" />
              <Input label="Phone" required placeholder="Contact number" />
              <Input label="Clinic Name" placeholder="Optional" />
              <Input label="Clinic Address" placeholder="Optional" />
            </>
          )}
        </div>
      </Modal>
    </div>
  )
}

export default CustomerDoctor
