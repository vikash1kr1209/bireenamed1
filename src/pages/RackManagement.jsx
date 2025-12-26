import { AlertTriangle, Plus } from 'lucide-react'
import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import Modal from '../components/Modal'

function RackManagement() {
  const [showModal, setShowModal] = useState(false)
  const [selectedRack, setSelectedRack] = useState(null)

  const racks = [
    { id: 'R-01-A', status: 'full', items: 45, capacity: 50, alert: false },
    { id: 'R-01-B', status: 'medium', items: 30, capacity: 50, alert: false },
    { id: 'R-02-A', status: 'low', items: 12, capacity: 50, alert: true },
    { id: 'R-02-B', status: 'full', items: 48, capacity: 50, alert: false },
    { id: 'R-03-A', status: 'empty', items: 0, capacity: 50, alert: false },
    { id: 'R-03-B', status: 'medium', items: 28, capacity: 50, alert: false },
  ]

  const getRackColor = (status) => {
    switch (status) {
      case 'full': return 'bg-red-100 border-red-300'
      case 'medium': return 'bg-yellow-100 border-yellow-300'
      case 'low': return 'bg-orange-100 border-orange-300'
      case 'empty': return 'bg-green-100 border-green-300'
      default: return 'bg-gray-100 border-gray-300'
    }
  }

  const getRackBadgeColor = (status) => {
    switch (status) {
      case 'full': return 'danger'
      case 'medium': return 'warning'
      case 'low': return 'warning'
      case 'empty': return 'success'
      default: return 'gray'
    }
  }

  return (
    <div className="p-lg space-y-lg">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Rack Management</h1>
        <Button variant="primary" icon={Plus} onClick={() => setShowModal(true)}>
          Add Rack
        </Button>
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Total Racks</p>
          <h3 className="text-3xl font-bold text-gray-900">18</h3>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Racks (Full)</p>
          <h3 className="text-3xl font-bold text-red-600">6</h3>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Space Utilization</p>
          <h3 className="text-3xl font-bold text-purple-600">68%</h3>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Alerts</p>
          <h3 className="text-3xl font-bold text-orange-600">2</h3>
        </Card>
      </div>

      {/* Rack Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-md">
        {racks.map(rack => (
          <div
            key={rack.id}
            onClick={() => setSelectedRack(rack)}
            className={`p-md rounded-lg border-2 cursor-pointer transition-all hover:shadow-lg ${getRackColor(rack.status)}`}
          >
            {rack.alert && (
              <div className="flex items-center gap-xs mb-md text-orange-700 text-sm font-semibold">
                <AlertTriangle className="w-4 h-4" />
                Alert
              </div>
            )}
            <h4 className="font-bold text-lg mb-sm text-gray-900">{rack.id}</h4>
            <div className="space-y-xs text-sm text-gray-700">
              <div className="flex justify-between">
                <span>Items:</span>
                <span className="font-semibold">{rack.items}/{rack.capacity}</span>
              </div>
              <div className="w-full bg-gray-300 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    rack.status === 'full' ? 'bg-red-500' :
                    rack.status === 'medium' ? 'bg-yellow-500' :
                    rack.status === 'low' ? 'bg-orange-500' :
                    'bg-green-500'
                  }`}
                  style={{ width: `${(rack.items / rack.capacity) * 100}%` }}
                />
              </div>
              <Badge variant={getRackBadgeColor(rack.status)} size="sm" className="w-full text-center">
                {rack.status}
              </Badge>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Pick Helper */}
      <Card header={<h3 className="font-bold text-gray-900">Quick Pick Helper 🔍</h3>}>
        <Input type="text" placeholder="Enter medicine name to find rack location..." />
        <div className="mt-md p-md bg-primary-50 rounded-lg border border-primary-200">
          <p className="text-sm font-semibold text-primary-700">Medicine: Aspirin 500mg</p>
          <p className="text-sm text-primary-600 mt-sm">📍 Location: <span className="font-bold text-lg">R-01-A (Top Shelf)</span></p>
        </div>
      </Card>

      {/* Rack Details Modal */}
      {selectedRack && (
        <Modal
          isOpen={!!selectedRack}
          onClose={() => setSelectedRack(null)}
          title={`Rack ${selectedRack.id} Details`}
          size="lg"
        >
          <div className="space-y-md">
            <div className="bg-gray-50 p-md rounded-lg">
              <div className="grid grid-cols-2 gap-md text-sm">
                <div>
                  <p className="text-gray-600">Capacity</p>
                  <p className="text-lg font-bold text-gray-900">{selectedRack.capacity} units</p>
                </div>
                <div>
                  <p className="text-gray-600">Current Items</p>
                  <p className="text-lg font-bold text-gray-900">{selectedRack.items} units</p>
                </div>
                <div>
                  <p className="text-gray-600">Available Space</p>
                  <p className="text-lg font-bold text-gray-900">{selectedRack.capacity - selectedRack.items} units</p>
                </div>
                <div>
                  <p className="text-gray-600">Status</p>
                  <Badge variant={getRackBadgeColor(selectedRack.status)}>{selectedRack.status}</Badge>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-md">Medicines in Rack:</h4>
              <div className="space-y-sm">
                <div className="flex justify-between items-center p-md bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900">Aspirin 500mg</p>
                    <p className="text-sm text-gray-600">Batch: ASP-B001</p>
                  </div>
                  <Badge variant="primary" size="sm">12 units</Badge>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Add Rack Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add New Rack"
        footer={[
          <Button key="cancel" variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>,
          <Button key="save" variant="primary">Add Rack</Button>,
        ]}
      >
        <div className="space-y-md">
          <Input label="Rack ID" placeholder="e.g., R-04-A" required />
          <Input label="Capacity (units)" type="number" placeholder="50" required />
          <Input label="Location/Area" placeholder="e.g., Near entrance, Back shelf" />
        </div>
      </Modal>
    </div>
  )
}

export default RackManagement
