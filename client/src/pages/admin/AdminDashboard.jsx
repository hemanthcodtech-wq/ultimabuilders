import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';
import { API_BASE } from '../../lib/api';
import { DashboardSkeleton } from '../../components/portal/Skeleton';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('ultima_token');
    fetch(`${API_BASE}/admin/dashboard`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setData(d))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardSkeleton />;

  const s = data?.stats || {};
  const cards = [
    { label: 'Total Customers / Leads', value: s.totalCustomers ?? 0 },
    { label: 'New Enquiries', value: s.newEnquiries ?? 0 },
    { label: 'Active Franchises', value: s.activeFranchises ?? 0 },
    { label: 'Pending Franchise Apps', value: s.pendingFranchiseApps ?? 0 },
    { label: 'Total Territories', value: s.totalTerritories ?? 0 },
    { label: 'Registered Builders', value: s.registeredBuilders ?? 0 },
    { label: 'Active Projects', value: s.activeProjects ?? 0 },
    { label: 'Total Recognized Revenue', value: `₹${(s.totalRevenue ?? 0).toLocaleString('en-IN')}` },
  ];

  const chartData = [
    { name: 'Customers', count: s.totalCustomers ?? 0 },
    { name: 'Franchises', count: s.totalFranchises ?? 0 },
    { name: 'Territories', count: s.totalTerritories ?? 0 },
    { name: 'Builders', count: s.registeredBuilders ?? 0 },
    { name: 'Projects', count: s.activeProjects ?? 0 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-nav text-2xl font-bold text-[#12372A]">Business Overview</h1>
          <p className="text-xs text-[#64748B] mt-1">
            Monitor and manage the complete ULTIMA BUILDERS construction network.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/admin/projects" className="px-4 py-2 bg-[#12372A] text-[#FAF8F2] text-xs font-semibold">
            Create Project
          </Link>
          <Link to="/admin/territories" className="px-4 py-2 bg-[#C5A46D] text-[#09251B] text-xs font-semibold">
            Assign Territory
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="p-5 bg-white border border-[#E5E7EB]">
            <p className="text-[11px] uppercase tracking-wider text-[#64748B] font-semibold">{c.label}</p>
            <p className="font-nav text-2xl font-bold text-[#12372A] mt-2">{c.value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 bg-white border border-[#E5E7EB]">
          <h3 className="font-nav text-sm font-semibold text-[#12372A] mb-4">Network Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#12372A" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-5 bg-white border border-[#E5E7EB]">
          <h3 className="font-nav text-sm font-semibold text-[#12372A] mb-4">Commission Overview</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={[
                  { label: 'Payable', amount: s.commissionsPayable ?? 0 },
                  { label: 'Paid', amount: s.commissionsPaid ?? 0 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area type="monotone" dataKey="amount" stroke="#C5A46D" fill="#C5A46D" fillOpacity={0.25} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 bg-white border border-[#E5E7EB]">
          <h3 className="font-nav text-sm font-semibold text-[#12372A] mb-3">Recent Customer Enquiries</h3>
          {data?.recentEnquiries?.length ? (
            <ul className="divide-y divide-[#E5E7EB] text-xs">
              {data.recentEnquiries.map((e) => (
                <li key={e.id} className="py-2.5 flex justify-between">
                  <span>
                    <strong>{e.full_name}</strong> — {e.location}
                  </span>
                  <span className="text-[#C5A46D] font-semibold">{e.status}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-[#64748B]">No recent enquiries.</p>
          )}
        </div>

        <div className="p-5 bg-white border border-[#E5E7EB]">
          <h3 className="font-nav text-sm font-semibold text-[#12372A] mb-3">Recent Franchise Applications</h3>
          {data?.recentFranchiseApps?.length ? (
            <ul className="divide-y divide-[#E5E7EB] text-xs">
              {data.recentFranchiseApps.map((f) => (
                <li key={f.id} className="py-2.5 flex justify-between">
                  <span>
                    <strong>{f.full_name}</strong> — {f.city || 'N/A'}
                  </span>
                  <span className="text-[#12372A] font-semibold">{f.status}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-[#64748B]">No recent applications.</p>
          )}
        </div>
      </div>
    </div>
  );
}
