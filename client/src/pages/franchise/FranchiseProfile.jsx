import { useEffect, useState } from 'react';
import { API_BASE } from '../../lib/api';
import { DashboardSkeleton } from '../../components/portal/Skeleton';

export default function FranchiseProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('ultima_token');
    fetch(`${API_BASE}/franchise/territory`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setProfile(d))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="font-nav text-2xl font-bold text-[#111133]">My Profile &amp; Agreement</h1>
        <p className="text-xs text-[#64748B] mt-1">
          Franchise partner details, allotted territory, and approved commission terms (read-only).
        </p>
      </div>

      <div className="bg-white border border-[#E5E7EB] p-6 grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
        <div><span className="text-[#64748B] block">Franchise ID</span><strong>{profile?.franchise_code || '-'}</strong></div>
        <div><span className="text-[#64748B] block">Partner Name</span><strong>{profile?.partner_name || '-'}</strong></div>
        <div><span className="text-[#64748B] block">Business Name</span><strong>{profile?.business_name || '-'}</strong></div>
        <div><span className="text-[#64748B] block">Mobile Number</span><strong>{profile?.mobile || '-'}</strong></div>
        <div><span className="text-[#64748B] block">Email Address</span><strong>{profile?.email || '-'}</strong></div>
        <div><span className="text-[#64748B] block">Office Space</span><strong>{profile?.office_space || '-'}</strong></div>
        <div>
          <span className="text-[#64748B] block">Allotted Territory</span>
          <strong>
            {profile?.area_name
              ? `${profile.area_name} (${profile.city}, ${profile.state})`
              : 'Pending Assignment'}
          </strong>
        </div>
        <div><span className="text-[#64748B] block">Account Status</span><strong>{profile?.account_status || '-'}</strong></div>
      </div>

      <div className="bg-[#111133] text-[#F7F7F9] p-6 border border-[#C9A66B]/40 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div>
          <p className="uppercase tracking-wider text-[#C9A66B] font-semibold">Franchise Fee</p>
          <p className="text-base font-bold mt-1">₹2,00,000 — {profile?.fee_status || 'Verified'}</p>
        </div>
        <div>
          <p className="uppercase tracking-wider text-[#C9A66B] font-semibold">Commission Structure (Read-Only)</p>
          <p className="text-base font-bold mt-1">5% Territory / 7% Independent</p>
        </div>
      </div>
    </div>
  );
}
