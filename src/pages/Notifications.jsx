import { Check, Trash2 } from 'lucide-react'
import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'

function Notifications() {
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'expiry', title: 'Expiry Alert', message: 'Aspirin 500mg (Batch ASP-B001) expires in 5 days', severity: 'critical', timestamp: '10 mins ago', read: false },
    { id: 2, type: 'stock', title: 'Low Stock Alert', message: 'Paracetamol 650mg stock is below minimum threshold', severity: 'warning', timestamp: '1 hour ago', read: false },
    { id: 3, type: 'payment', title: 'Payment Due', message: 'Payment due to ABC Pharma Ltd - ₹25,000', severity: 'warning', timestamp: '2 hours ago', read: true },
    { id: 4, type: 'order', title: 'Order Received', message: 'Purchase order PO-002 has been delivered', severity: 'info', timestamp: '5 hours ago', read: true },
    { id: 5, type: 'expiry', title: 'Critical Expiry', message: 'Cough Syrup XYZ (Batch CSY-B004) has expired', severity: 'critical', timestamp: 'Yesterday', read: true },
    { id: 6, type: 'report', title: 'Daily Summary Ready', message: 'Your daily sales report is ready for download', severity: 'success', timestamp: 'Yesterday', read: true },
  ])

  const getIcon = (type) => {
    switch (type) {
      case 'expiry': return '📅'
      case 'stock': return '📦'
      case 'payment': return '💳'
      case 'order': return '🚚'
      case 'report': return '📊'
      default: return '📢'
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700' }
      case 'warning': return { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700' }
      case 'info': return { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700' }
      case 'success': return { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700' }
      default: return { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-700' }
    }
  }

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="p-lg space-y-lg">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            Mark all as read
          </Button>
        )}
      </div>

      {/* Filter Tabs */}
      <Card>
        <div className="flex gap-md border-b border-gray-200 -mx-lg -mt-md px-lg pt-md">
          <button className="pb-md px-lg font-semibold border-b-2 border-primary-600 text-primary-600">
            All ({notifications.length})
          </button>
          <button className="pb-md px-lg font-semibold border-b-2 border-transparent text-gray-600 hover:text-gray-900">
            Unread ({unreadCount})
          </button>
          <button className="pb-md px-lg font-semibold border-b-2 border-transparent text-gray-600 hover:text-gray-900">
            Expiry
          </button>
          <button className="pb-md px-lg font-semibold border-b-2 border-transparent text-gray-600 hover:text-gray-900">
            Stock
          </button>
        </div>
      </Card>

      {/* Notifications List */}
      <div className="space-y-sm">
        {notifications.length === 0 ? (
          <Card className="text-center py-xl">
            <p className="text-gray-600 text-lg">No notifications</p>
          </Card>
        ) : (
          notifications.map(notif => {
            const colors = getSeverityColor(notif.severity)
            return (
              <Card
                key={notif.id}
                className={`${colors.bg} border-l-4 ${colors.border} ${!notif.read ? 'ring-1 ring-primary-300' : ''}`}
              >
                <div className="flex items-start justify-between gap-md">
                  <div className="flex items-start gap-md flex-1">
                    <div className="text-2xl flex-shrink-0">{getIcon(notif.type)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-sm mb-sm">
                        <h4 className={`font-bold text-gray-900`}>{notif.title}</h4>
                        {!notif.read && (
                          <Badge variant="primary" size="sm">New</Badge>
                        )}
                        <Badge variant={notif.severity} size="sm">
                          {notif.severity === 'critical' ? '🔴' : notif.severity === 'warning' ? '🟡' : notif.severity === 'success' ? '✅' : '🔵'}
                          {' '}{notif.severity}
                        </Badge>
                      </div>
                      <p className={`text-sm ${colors.text} mb-sm`}>{notif.message}</p>
                      <p className="text-xs text-gray-500">{notif.timestamp}</p>
                    </div>
                  </div>
                  <div className="flex gap-sm flex-shrink-0">
                    {!notif.read && (
                      <button
                        onClick={() => markAsRead(notif.id)}
                        className="p-sm hover:bg-white rounded-lg transition-colors"
                        title="Mark as read"
                      >
                        <Check className="w-5 h-5 text-gray-600" />
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notif.id)}
                      className="p-sm hover:bg-white rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                {notif.type === 'expiry' && (
                  <div className="mt-md flex gap-sm">
                    <Button variant="danger" size="sm">Dispose Batch</Button>
                    <Button variant="outline" size="sm">View Details</Button>
                  </div>
                )}
                {notif.type === 'stock' && (
                  <div className="mt-md flex gap-sm">
                    <Button variant="primary" size="sm">Create PO</Button>
                    <Button variant="outline" size="sm">View Inventory</Button>
                  </div>
                )}
                {notif.type === 'payment' && (
                  <div className="mt-md flex gap-sm">
                    <Button variant="primary" size="sm">Pay Now</Button>
                    <Button variant="outline" size="sm">View Ledger</Button>
                  </div>
                )}
              </Card>
            )
          })
        )}
      </div>

      {/* Notification Settings */}
      <Card header={<h3 className="font-bold text-gray-900">Notification Preferences</h3>}>
        <div className="space-y-md">
          <div className="flex items-center justify-between p-md bg-gray-50 rounded-lg border border-gray-200">
            <div>
              <p className="font-semibold text-gray-900">Expiry Alerts</p>
              <p className="text-sm text-gray-600">Get notified 7, 30, and 60 days before expiry</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between p-md bg-gray-50 rounded-lg border border-gray-200">
            <div>
              <p className="font-semibold text-gray-900">Low Stock Alerts</p>
              <p className="text-sm text-gray-600">Notify when stock falls below minimum</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between p-md bg-gray-50 rounded-lg border border-gray-200">
            <div>
              <p className="font-semibold text-gray-900">Daily Summary</p>
              <p className="text-sm text-gray-600">Get daily sales and inventory summary</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between p-md bg-gray-50 rounded-lg border border-gray-200">
            <div>
              <p className="font-semibold text-gray-900">Payment Reminders</p>
              <p className="text-sm text-gray-600">Notify about pending payments and dues</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Notifications
