import { Download, FileText, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'

function GSTAccounting() {
  const [selectedMonth, setSelectedMonth] = useState('january')

  const chartData = [
    { week: 'W1', sales: 45000, purchases: 32000, gstIn: 2880, gstOut: 4050 },
    { week: 'W2', sales: 52000, purchases: 38000, gstIn: 3420, gstOut: 4680 },
    { week: 'W3', sales: 48000, purchases: 35000, gstIn: 3150, gstOut: 4320 },
    { week: 'W4', sales: 56000, purchases: 40000, gstIn: 3600, gstOut: 5040 },
  ]

  const gstrData = {
    january: {
      sales: 2458000,
      purchases: 1548000,
      gstOut: 221220,
      gstIn: 139320,
      netGst: 81900,
    }
  }

  const current = gstrData[selectedMonth]

  return (
    <div className="p-lg space-y-lg">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">GST & Accounting Dashboard</h1>
        <div className="flex gap-sm">
          <Button variant="outline" icon={Download}>Export GSTR1</Button>
          <Button variant="outline" icon={Download}>Export GSTR2</Button>
        </div>
      </div>

      {/* Month Selector */}
      <Card>
        <div className="flex gap-sm overflow-x-auto">
          {['january', 'february', 'march'].map(month => (
            <button
              key={month}
              onClick={() => setSelectedMonth(month)}
              className={`px-lg py-sm rounded-lg font-semibold text-sm whitespace-nowrap transition-all ${
                selectedMonth === month
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {month.charAt(0).toUpperCase() + month.slice(1)}
            </button>
          ))}
        </div>
      </Card>

      {/* GST Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Total Sales</p>
          <h3 className="text-3xl font-bold text-gray-900">₹{(current.sales / 100000).toFixed(1)}L</h3>
          <p className="text-xs text-gray-500 mt-sm">Including GST</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">Total Purchases</p>
          <h3 className="text-3xl font-bold text-gray-900">₹{(current.purchases / 100000).toFixed(1)}L</h3>
          <p className="text-xs text-gray-500 mt-sm">Including GST</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">GST Collected (Out)</p>
          <h3 className="text-3xl font-bold text-primary-600">₹{(current.gstOut / 1000).toFixed(1)}K</h3>
          <Badge variant="info" size="sm" className="mt-sm">To Be Paid</Badge>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-sm">GST Paid (In)</p>
          <h3 className="text-3xl font-bold text-secondary-600">₹{(current.gstIn / 1000).toFixed(1)}K</h3>
          <Badge variant="success" size="sm" className="mt-sm">Input Credit</Badge>
        </Card>
      </div>

      {/* Net GST */}
      <Card className="border-l-4 border-primary-600 bg-primary-50">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-primary-700 font-semibold mb-sm">Net GST Payable</p>
            <h3 className="text-4xl font-bold text-primary-900">₹{(current.netGst / 1000).toFixed(1)}K</h3>
          </div>
          <Button variant="primary">
            <FileText className="w-4 h-4" />
            Generate Invoice
          </Button>
        </div>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {/* Sales vs Purchases */}
        <Card header={<h3 className="font-bold text-gray-900">Weekly Sales & Purchases</h3>}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="week" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
              <Legend />
              <Bar dataKey="sales" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              <Bar dataKey="purchases" fill="#f87171" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* GST In vs Out */}
        <Card header={<h3 className="font-bold text-gray-900">GST In vs Out</h3>}>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="week" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
              <Legend />
              <Line type="monotone" dataKey="gstOut" stroke="#0ea5e9" strokeWidth={2} />
              <Line type="monotone" dataKey="gstIn" stroke="#22c55e" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Reports */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <Card header={<h3 className="font-bold text-gray-900 flex items-center gap-sm"><FileText className="w-5 h-5" />Day Book</h3>}>
          <div className="space-y-sm text-sm">
            <div className="flex justify-between border-b border-gray-200 pb-sm">
              <span className="text-gray-600">Total Entries</span>
              <span className="font-bold">127</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-sm">
              <span className="text-gray-600">Debit</span>
              <span className="font-bold text-secondary-600">₹1,245,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Credit</span>
              <span className="font-bold text-orange-600">₹854,500</span>
            </div>
            <Button variant="outline" size="sm" className="w-full mt-md">View Full Report</Button>
          </div>
        </Card>

        <Card header={<h3 className="font-bold text-gray-900 flex items-center gap-sm"><TrendingUp className="w-5 h-5" />Purchase Report</h3>}>
          <div className="space-y-sm text-sm">
            <div className="flex justify-between border-b border-gray-200 pb-sm">
              <span className="text-gray-600">Total Orders</span>
              <span className="font-bold">24</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-sm">
              <span className="text-gray-600">Total Amount</span>
              <span className="font-bold">₹15,48,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Avg Per Order</span>
              <span className="font-bold">₹64,500</span>
            </div>
            <Button variant="outline" size="sm" className="w-full mt-md">View Details</Button>
          </div>
        </Card>

        <Card header={<h3 className="font-bold text-gray-900 flex items-center gap-sm"><TrendingUp className="w-5 h-5" />Sales Report</h3>}>
          <div className="space-y-sm text-sm">
            <div className="flex justify-between border-b border-gray-200 pb-sm">
              <span className="text-gray-600">Total Invoices</span>
              <span className="font-bold">156</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-sm">
              <span className="text-gray-600">Total Sales</span>
              <span className="font-bold">₹24,58,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Avg Per Invoice</span>
              <span className="font-bold">₹15,750</span>
            </div>
            <Button variant="outline" size="sm" className="w-full mt-md">View Details</Button>
          </div>
        </Card>
      </div>

      {/* Cash Flow */}
      <Card header={<h3 className="font-bold text-gray-900">Cash Flow Summary</h3>}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          <div className="p-md bg-green-50 rounded-lg border border-green-200">
            <p className="text-green-700 text-sm font-semibold mb-sm">Cash In</p>
            <h4 className="text-3xl font-bold text-green-600">₹24,58,000</h4>
            <p className="text-xs text-green-600 mt-sm">From sales & collections</p>
          </div>
          <div className="p-md bg-red-50 rounded-lg border border-red-200">
            <p className="text-red-700 text-sm font-semibold mb-sm">Cash Out</p>
            <h4 className="text-3xl font-bold text-red-600">₹15,48,000</h4>
            <p className="text-xs text-red-600 mt-sm">For purchases & payments</p>
          </div>
          <div className="p-md bg-primary-50 rounded-lg border border-primary-200">
            <p className="text-primary-700 text-sm font-semibold mb-sm">Net Cash Flow</p>
            <h4 className="text-3xl font-bold text-primary-600">₹9,10,000</h4>
            <p className="text-xs text-primary-600 mt-sm">Positive cash position</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default GSTAccounting
