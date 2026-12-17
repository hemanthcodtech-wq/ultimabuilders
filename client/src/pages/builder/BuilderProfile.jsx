import { useEffect, useState } from 'react';
import { API_BASE } from '../../lib/api';
import { DashboardSkeleton } from '../../components/portal/Skeleton';

export default function BuilderProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('ultima_token');
    fetch(`${API_BASE}/builder/profile`, {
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
        <h1 className="font-nav text-2xl font-bold text-[#12372A]">My Profile</h1>
        <p className="text-xs text-[#64748B] mt-1">Builder registration, operating areas, and security deposit status.</p>
      </div>

      <div className="bg-white border border-[#E5E7EB] p-6 grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
        <div><span className="text-[#64748B] block">Builder ID</span><strong>{profile?.builder_code || '-'}</strong></div>
        <div><span className="text-[#64748B] block">Full Name</span><strong>{profile?.builder_name || '-'}</strong></div>
        <div><span className="text-[#64748B] block">Company Name</span><strong>{profile?.company_name || '-'}</strong></div>
        <div><span className="text-[#64748B] block">Mobile</span><strong>{profile?.mobile || '-'}</strong></div>
        <div><span className="text-[#64748B] block">Email</span><strong>{profile?.email || '-'}</strong></div>
        <div><span className="text-[#64748B] block">Experience</span><strong>{profile?.experience_years || 0} Years</strong></div>
        <div><span className="text-[#64748B] block">Approved Operating Area</span><strong>{profile?.operating_area || profile?.city || '-'}</strong></div>
        <div><span className="text-[#64748B] block">Account Status</span><strong>{profile?.account_status || '-'}</strong></div>
      </div>

      <div className="bg-[#12372A] text-[#FAF8F2] p-6 border border-[#C5A46D]/40 text-xs space-y-1">
        <p className="uppercase tracking-wider text-[#C5A46D] font-semibold">Security Deposit (Read-Only)</p>
        <p className="text-base font-bold">₹1,00,000 Refundable Security Deposit — {profile?.deposit_status || 'Verified'}</p>
        <p className="text-[#E8E0D2]/80">Subject to company terms and completion of contractual obligations.</p>
      </div>
    </div>
  );
}
