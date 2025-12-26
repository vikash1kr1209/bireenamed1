import { AlertCircle, Clock, DollarSign, Package, TrendingUp, Users } from 'lucide-react'
import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Badge from '../components/Badge'
import Card from '../components/Card'

function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('today')

  const chartDataSales = [
    { name: 'Mon', sales: 4000, returns: 240 },
    { name: 'Tue', sales: 3000, returns: 221 },
    { name: 'Wed', sales: 2000, returns: 229 },
    { name: 'Thu', sales: 2780, returns: 200 },
    { name: 'Fri', sales: 1890, returns: 229 },
    { name: 'Sat', sales: 2390, returns: 200 },
    { name: 'Sun', sales: 3490, returns: 210 },
  ]

  const chartDataCategory = [
    { name: 'Antibiotics', value: 35, fill: '#0ea5e9' },
    { name: 'Pain Relief', value: 25, fill: '#22c55e' },
    { name: 'Vitamins', value: 20, fill: '#8b5cf6' },
    { name: 'Digestive', value: 12, fill: '#f59e0b' },
    { name: 'Others', value: 8, fill: '#6b7280' },
  ]

  const stockAlerts = [
    { name: 'Aspirin 500mg', current: 45, minimum: 100, status: 'critical' },
    { name: 'Paracetamol 650mg', current: 89, minimum: 100, status: 'warning' },
    { name: 'Amoxicillin 250mg', current: 120, minimum: 100, status: 'ok' },
  ]

  const expiryAlerts = [
    { name: 'Cough Syrup XYZ', batchNo: 'B12345', expiry: '2024-02-15', daysLeft: 15, status: '30-day' },
    { name: 'Injection DEF', batchNo: 'B12346', expiry: '2024-01-30', daysLeft: 5, status: '7-day' },
    { name: 'Vitamin C 500mg', batchNo: 'B12347', expiry: '2024-06-30', daysLeft: 187, status: 'ok' },
  ]

  const statsCards = [
    { title: "Today's Sales", value: '₹24,580', change: '+12%', icon: DollarSign, color: 'primary' },
    { title: 'Monthly Sales', value: '₹524,580', change: '+8%', icon: TrendingUp, color: 'secondary' },
    { title: 'Stock Value', value: '₹845,210', change: '-2%', icon: Package, color: 'accent' },
    { title: 'Customers', value: '1,245', change: '+5%', icon: Users, color: 'primary' },
  ]

  const pendingOrders = [
    { id: 'PO-001', supplier: 'ABC Pharma', amount: '₹50,000', date: '2024-01-10', status: 'pending' },
    { id: 'PO-002', supplier: 'XYZ Medical', amount: '₹35,000', date: '2024-01-11', status: 'pending' },
  ]

  return (
    <div className="p-lg space-y-lg">
      {/* Header with Period Selector */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Welcome Back! 👋</h1>
        <div className="flex gap-sm">
          {['today', 'week', 'month', 'year'].map(period => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-lg py-sm rounded-lg font-semibold text-sm transition-all ${
                selectedPeriod === period
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        {statsCards.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <Card key={idx} className="relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-10 transform translate-x-8 -translate-y-8">
                <Icon className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <p className="text-gray-600 text-sm font-medium mb-xs">{stat.title}</p>
                <h3 className="text-3xl font-bold text-gray-900 mb-sm">{stat.value}</h3>
                <Badge variant={stat.color === 'primary' ? 'success' : stat.color === 'secondary' ? 'info' : 'primary'} size="sm">
                  {stat.change}
                </Badge>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Sales & Returns Chart */}
        <Card className="lg:col-span-2" header={<h3 className="font-bold text-gray-900">Weekly Sales & Returns</h3>}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartDataSales} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Legend />
              <Bar dataKey="sales" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              <Bar dataKey="returns" fill="#f87171" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Category Distribution */}
        <Card header={<h3 className="font-bold text-gray-900">Sales by Category</h3>}>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={chartDataCategory}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name} ${value}%`}
              />
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Alerts & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {/* Stock Alerts */}
        <Card header={<div className="flex items-center gap-sm"><AlertCircle className="w-5 h-5 text-yellow-500" /><h3 className="font-bold text-gray-900">Stock Alerts</h3></div>}>
          <div className="space-y-sm">
            {stockAlerts.map((alert, idx) => (
              <div key={idx} className="flex justify-between items-center p-md bg-gray-50 rounded-lg border border-gray-200">
                <div>
                  <p className="font-semibold text-gray-900">{alert.name}</p>
                  <p className="text-sm text-gray-600">Current: {alert.current} | Min: {alert.minimum}</p>
                </div>
                <Badge variant={alert.status === 'critical' ? 'danger' : alert.status === 'warning' ? 'warning' : 'success'} size="sm">
                  {alert.status === 'critical' ? '🔴 Critical' : alert.status === 'warning' ? '🟡 Warning' : '✅ OK'}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Expiry Alerts */}
        <Card header={<div className="flex items-center gap-sm"><Clock className="w-5 h-5 text-orange-500" /><h3 className="font-bold text-gray-900">Expiry Alerts</h3></div>}>
          <div className="space-y-sm">
            {expiryAlerts.map((alert, idx) => (
              <div key={idx} className="flex justify-between items-center p-md bg-gray-50 rounded-lg border border-gray-200">
                <div>
                  <p className="font-semibold text-gray-900">{alert.name}</p>
                  <p className="text-sm text-gray-600">Batch: {alert.batchNo} | Expires: {alert.expiry}</p>
                </div>
                <Badge variant={alert.status === '7-day' ? 'danger' : alert.status === '30-day' ? 'warning' : 'success'} size="sm">
                  {alert.daysLeft} days
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Pending Orders & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {/* Pending Orders */}
        <Card header={<h3 className="font-bold text-gray-900">Pending Purchase Orders</h3>}>
          <div className="space-y-sm">
            {pendingOrders.map((order, idx) => (
              <div key={idx} className="flex justify-between items-center p-md bg-blue-50 rounded-lg border border-blue-200">
                <div>
                  <p className="font-semibold text-gray-900">{order.id}</p>
                  <p className="text-sm text-gray-600">{order.supplier} • {order.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{order.amount}</p>
                  <Badge variant="warning" size="sm">Pending</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card header={<h3 className="font-bold text-gray-900">Quick Actions</h3>}>
          <div className="grid grid-cols-2 gap-sm">
            <button className="p-md bg-primary-50 hover:bg-primary-100 rounded-lg text-center transition-colors border border-primary-200">
              <p className="text-2xl mb-sm">🧾</p>
              <p className="font-semibold text-sm text-primary-700">New Sale</p>
            </button>
            <button className="p-md bg-secondary-50 hover:bg-secondary-100 rounded-lg text-center transition-colors border border-secondary-200">
              <p className="text-2xl mb-sm">📦</p>
              <p className="font-semibold text-sm text-secondary-700">New Purchase</p>
            </button>
            <button className="p-md bg-purple-50 hover:bg-purple-100 rounded-lg text-center transition-colors border border-purple-200">
              <p className="text-2xl mb-sm">💊</p>
              <p className="font-semibold text-sm text-purple-700">Add Medicine</p>
            </button>
            <button className="p-md bg-orange-50 hover:bg-orange-100 rounded-lg text-center transition-colors border border-orange-200">
              <p className="text-2xl mb-sm">📊</p>
              <p className="font-semibold text-sm text-orange-700">View Reports</p>
            </button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard
