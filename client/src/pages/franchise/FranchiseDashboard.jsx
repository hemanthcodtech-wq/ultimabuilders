import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE } from '../../lib/api';
import { DashboardSkeleton } from '../../components/portal/Skeleton';

export default function FranchiseDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('ultima_token');
    fetch(`${API_BASE}/franchise/dashboard`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setData(d))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardSkeleton />;

  const f = data?.franchise || {};
  const s = data?.stats || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-nav text-2xl font-bold text-[#111133]">
            Welcome Back, {f.partner_name || 'Partner'}!
          </h1>
          <p className="text-xs text-[#64748B] mt-1">
            Manage your territory, customer relationships, construction projects and business growth.
          </p>
        </div>
        <Link
          to="/franchise/customers/add"
          className="px-4 py-2.5 bg-[#C9A66B] text-[#050522] text-xs font-semibold uppercase tracking-wider"
        >
          Add New Customer
        </Link>
      </div>

      {/* Franchise Overview Card */}
      <div className="p-6 bg-[#111133] text-[#F7F7F9] border border-[#C9A66B]/40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#C9A66B]">Franchise ID</p>
          <p className="font-semibold mt-1">{f.franchise_code || 'FR-001'}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#C9A66B]">Business Name</p>
          <p className="font-semibold mt-1">{f.business_name || '-'}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#C9A66B]">Allotted Territory</p>
          <p className="font-semibold mt-1">{f.area_name || 'Unassigned'}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#C9A66B]">Account Status</p>
          <p className="font-semibold mt-1">{f.account_status || 'Active'}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Customer Leads', value: s.totalLeads ?? 0 },
          { label: 'Company-Generated (5%)', value: s.companyLeads ?? 0 },
          { label: 'Independent Leads (7%)', value: s.independentLeads ?? 0 },
          { label: 'Active Projects', value: s.activeProjects ?? 0 },
          { label: 'Completed Projects', value: s.completedProjects ?? 0 },
          { label: 'Approved Commission', value: `₹${(s.approvedCommission ?? 0).toLocaleString('en-IN')}` },
          { label: 'Commission Received', value: `₹${(s.receivedCommission ?? 0).toLocaleString('en-IN')}` },
          { label: 'Outstanding Commission', value: `₹${(s.outstandingCommission ?? 0).toLocaleString('en-IN')}` },
        ].map((c) => (
          <div key={c.label} className="p-5 bg-white border border-[#E5E7EB]">
            <p className="text-[11px] uppercase tracking-wider text-[#64748B] font-semibold">{c.label}</p>
            <p className="font-nav text-2xl font-bold text-[#111133] mt-2">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
