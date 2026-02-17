import { useEffect, useState } from 'react';
import { DollarSign, ShoppingBag, Package, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../../api/client';
import type { DashboardStats } from '../../types';
import { formatPrice } from '../../lib/utils';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/stats').then((res) => {
      setStats(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (!stats) return null;

  const statCards = [
    { label: 'Total Revenue', value: formatPrice(stats.totalRevenue), icon: DollarSign, color: 'bg-green-50 text-green-600' },
    { label: 'Total Orders', value: stats.totalOrders.toString(), icon: ShoppingBag, color: 'bg-primary-50 text-primary-600' },
    { label: 'Items Sold', value: stats.totalItemsSold.toString(), icon: Package, color: 'bg-amber-50 text-amber-600' },
    { label: 'Avg Order', value: stats.totalOrders > 0 ? formatPrice(stats.totalRevenue / stats.totalOrders) : '$0.00', icon: TrendingUp, color: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div key={card.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${card.color}`}>
              <card.icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
            <p className="text-sm text-gray-500 mt-0.5">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Revenue (Last 7 Days)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.revenueByDay}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12, fill: '#9ca3af' }}
                  tickFormatter={(v) => new Date(v).toLocaleDateString('en', { weekday: 'short' })}
                />
                <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  formatter={(value) => [formatPrice(Number(value)), 'Revenue']}
                  contentStyle={{ borderRadius: 12, border: '1px solid #e5e7eb', fontSize: 13 }}
                />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order Status */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Order Status</h2>
          <div className="space-y-3">
            {stats.ordersByStatus.map((s) => {
              const colors: Record<string, string> = {
                new: 'bg-blue-100 text-blue-700',
                preparing: 'bg-amber-100 text-amber-700',
                completed: 'bg-green-100 text-green-700',
              };
              return (
                <div key={s.status} className="flex items-center justify-between">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-medium capitalize ${colors[s.status] || 'bg-gray-100 text-gray-700'}`}>
                    {s.status}
                  </span>
                  <span className="text-lg font-bold text-gray-900">{s.count}</span>
                </div>
              );
            })}
          </div>

          <h2 className="text-base font-semibold text-gray-900 mt-8 mb-4">Popular Items</h2>
          <div className="space-y-3">
            {stats.popularProducts.map((p) => (
              <div key={p.product?.id} className="flex items-center gap-3">
                <img
                  src={p.product?.image}
                  alt={p.product?.name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{p.product?.name}</p>
                  <p className="text-xs text-gray-400">{p.totalSold} sold</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h2 className="text-base font-semibold text-gray-900 mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="pb-3 font-medium">Order</th>
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {stats.recentOrders.slice(0, 5).map((order) => {
                const statusColors: Record<string, string> = {
                  new: 'bg-blue-100 text-blue-700',
                  preparing: 'bg-amber-100 text-amber-700',
                  completed: 'bg-green-100 text-green-700',
                };
                return (
                  <tr key={order.id}>
                    <td className="py-3 font-mono text-xs text-gray-500">{order.orderNumber}</td>
                    <td className="py-3 text-gray-900">{order.customerName}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-md text-xs font-medium capitalize ${statusColors[order.status] || 'bg-gray-100'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 text-right font-semibold text-gray-900">
                      {formatPrice(order.totalAmount)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
