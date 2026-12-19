import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE } from '../../lib/api';
import { DashboardSkeleton } from '../../components/portal/Skeleton';

export default function BuilderDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('ultima_token');
    fetch(`${API_BASE}/builder/dashboard`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setData(d))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardSkeleton />;

  const b = data?.builder || {};
  const s = data?.stats || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-nav text-2xl font-bold text-[#111133]">
            Welcome Back, {b.builder_name || 'Builder'}!
          </h1>
          <p className="text-xs text-[#64748B] mt-1">
            Explore construction opportunities and manage your assigned projects with ULTIMA BUILDERS.
          </p>
        </div>
        <Link
          to="/builder/available-projects"
          className="px-4 py-2.5 bg-[#C9A66B] text-[#050522] text-xs font-semibold uppercase tracking-wider"
        >
          Browse Available Projects
        </Link>
      </div>

      {/* Builder Overview */}
      <div className="p-6 bg-[#111133] text-[#F7F7F9] border border-[#C9A66B]/40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#C9A66B]">Builder ID</p>
          <p className="font-semibold mt-1">{b.builder_code || '-'}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#C9A66B]">Company Name</p>
          <p className="font-semibold mt-1">{b.company_name || '-'}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#C9A66B]">Approved Operating Area</p>
          <p className="font-semibold mt-1">{b.operating_area || b.city || '-'}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#C9A66B]">Registration Status</p>
          <p className="font-semibold mt-1">{b.account_status || 'Active'}</p>
        </div>
      </div>

      {/* 6 Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { label: 'Available Projects', value: s.availableProjects ?? 0 },
          { label: 'Assigned Projects', value: s.assignedProjects ?? 0 },
          { label: 'Submitted Quotations', value: s.submittedQuotations ?? 0 },
          { label: 'Pending Quotations', value: s.pendingQuotations ?? 0 },
          { label: 'Ongoing Projects', value: s.ongoingProjects ?? 0 },
          { label: 'Completed Projects', value: s.completedProjects ?? 0 },
        ].map((c) => (
          <div key={c.label} className="p-5 bg-white border border-[#E5E7EB]">
            <p className="text-[11px] uppercase tracking-wider text-[#64748B] font-semibold">{c.label}</p>
            <p className="font-nav text-2xl font-bold text-[#111133] mt-2">{c.value}</p>
          </div>
        ))}
      </div>

      {/* Latest Available Projects */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-nav text-base font-bold text-[#111133]">Latest Available Projects</h2>
          <Link to="/builder/available-projects" className="text-xs text-[#C9A66B] font-semibold hover:underline">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {(data?.latestAvailable || []).map((p) => (
            <div key={p.id} className="bg-white border border-[#E5E7EB] overflow-hidden flex flex-col justify-between">
              <div>
                <img
                  src={p.image_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'}
                  alt={p.project_name}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4 space-y-1.5">
                  <p className="text-[11px] uppercase tracking-wider text-[#C9A66B]">{p.project_code} • {p.property_type}</p>
                  <h3 className="font-nav font-semibold text-[#111133]">{p.project_name}</h3>
                  <p className="text-xs text-[#64748B]">{p.location} • {p.built_up_area || '-'}</p>
                </div>
              </div>
              <div className="px-4 pb-4">
                <Link
                  to={`/builder/available-projects/${p.id}`}
                  className="block text-center py-2 bg-[#111133] text-[#F7F7F9] text-xs font-semibold"
                >
                  View Project
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
