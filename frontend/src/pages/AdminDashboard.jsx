import { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FiUsers, FiShoppingBag, FiMousePointer, FiDollarSign, FiTrendingUp, FiPercent } from 'react-icons/fi';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const COLORS = ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe', '#ede9fe'];

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState(30);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      adminAPI.getDashboard(),
      adminAPI.getAnalytics({ days }),
    ])
      .then(([dashRes, analRes]) => {
        setDashboard(dashRes.data.dashboard);
        setAnalytics(analRes.data.analytics);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [days]);

  if (loading) return <LoadingSpinner size="lg" />;
  if (!dashboard) return <p className="text-center py-16 text-gray-500">Failed to load dashboard</p>;

  const stats = [
    { label: 'Total Users', value: dashboard.totalUsers, icon: FiUsers, color: 'bg-blue-50 text-blue-600' },
    { label: 'Products', value: dashboard.totalProducts, icon: FiShoppingBag, color: 'bg-green-50 text-green-600' },
    { label: 'Total Clicks', value: dashboard.totalClicks.toLocaleString(), icon: FiMousePointer, color: 'bg-purple-50 text-purple-600' },
    { label: 'Conversions', value: dashboard.totalConversions, icon: FiTrendingUp, color: 'bg-orange-50 text-orange-600' },
    { label: 'Revenue', value: `$${dashboard.totalRevenue.toFixed(2)}`, icon: FiDollarSign, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Conv. Rate', value: `${dashboard.conversionRate}%`, icon: FiPercent, color: 'bg-pink-50 text-pink-600' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <select
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="px-3 py-2 border rounded-lg text-sm bg-white"
        >
          <option value={7}>Last 7 days</option>
          <option value={30}>Last 30 days</option>
          <option value={90}>Last 90 days</option>
        </select>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl shadow-sm p-4 border">
            <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg ${color} mb-3`}>
              <Icon className="h-5 w-5" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-sm text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Clicks & Conversions Over Time */}
        <div className="bg-white rounded-xl shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Clicks & Conversions</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analytics?.clicksByDay || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="_id" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="clicks" stroke="#6366f1" strokeWidth={2} name="Clicks" />
              <Line type="monotone" dataKey="conversions" stroke="#10b981" strokeWidth={2} name="Conversions" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Over Time */}
        <div className="bg-white rounded-xl shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics?.clicksByDay || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="_id" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(value) => `$${Number(value).toFixed(2)}`} />
              <Bar dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} name="Revenue" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <div className="bg-white rounded-xl shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Clicks by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analytics?.clicksByCategory || []}
                dataKey="clicks"
                nameKey="_id"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ _id, clicks }) => `${_id}: ${clicks}`}
              >
                {(analytics?.clicksByCategory || []).map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Products</h3>
          <div className="space-y-4">
            {dashboard.topProducts?.map((product, i) => (
              <div key={product._id} className="flex items-center gap-4">
                <span className="text-lg font-bold text-gray-400 w-6">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{product.name}</p>
                  <p className="text-sm text-gray-500">
                    {product.clicks} clicks · {product.conversions} conversions
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-yellow-400">★</span>
                  <span className="text-sm font-medium">{product.averageRating?.toFixed(1) || '0.0'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Clicks */}
      <div className="mt-6 bg-white rounded-xl shadow-sm p-6 border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Clicks</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">Product</th>
                <th className="pb-3 font-medium">Affiliate</th>
                <th className="pb-3 font-medium">Converted</th>
                <th className="pb-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.recentClicks?.map((click) => (
                <tr key={click._id} className="border-b last:border-0">
                  <td className="py-3">{click.product?.name || 'N/A'}</td>
                  <td className="py-3">{click.affiliateCode || '—'}</td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        click.converted
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {click.converted ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="py-3 text-gray-500">
                    {new Date(click.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
