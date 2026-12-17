import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { API_BASE } from '../../lib/api';

export default function FranchiseAddCustomerPage() {
  const [form, setForm] = useState({
    full_name: '',
    mobile: '',
    email: '',
    location: '',
    property_type: 'Independent House',
    plot_area: '',
    built_up_area: '',
    floors: 'G + 1',
    package_name: 'Premium',
    estimated_budget: '',
    notes: '',
  });
  const [refId, setRefId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('ultima_token');
      const res = await fetch(`${API_BASE}/franchise/customers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to register customer');
      setRefId(data.reference_id);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (refId) {
    return (
      <div className="max-w-xl bg-white border border-[#C5A46D] p-8 text-center space-y-3">
        <CheckCircle2 className="w-10 h-10 text-[#12372A] mx-auto" />
        <p className="text-xs uppercase tracking-widest text-[#C5A46D]">Lead Reference: {refId}</p>
        <h2 className="font-nav text-xl font-bold text-[#12372A]">Customer Lead Registered</h2>
        <p className="text-xs text-[#64748B]">
          Submitted as Franchise-Generated (7% proposed commission, subject to Admin verification).
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-nav text-2xl font-bold text-[#12372A]">Add New Customer</h1>
        <p className="text-xs text-[#64748B] mt-1">
          Register an independently generated customer lead (subject to Admin verification).
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-[#E5E7EB] p-6 space-y-4 text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input required placeholder="Customer Full Name *" value={form.full_name} onChange={(e) => update('full_name', e.target.value)} className="px-3.5 py-2.5 border border-[#E5E7EB] bg-[#FAF8F2]" />
          <input required type="tel" inputMode="numeric" maxLength={10} pattern="\d{10}" title="Please enter a valid 10-digit mobile number" placeholder="Mobile Number (10 digits) *" value={form.mobile} onChange={(e) => update('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))} className="px-3.5 py-2.5 border border-[#E5E7EB] bg-[#FAF8F2]" />
          <input required type="email" placeholder="Email Address *" value={form.email} onChange={(e) => update('email', e.target.value)} className="px-3.5 py-2.5 border border-[#E5E7EB] bg-[#FAF8F2]" />
          <input required placeholder="Construction Location *" value={form.location} onChange={(e) => update('location', e.target.value)} className="px-3.5 py-2.5 border border-[#E5E7EB] bg-[#FAF8F2]" />
          <input placeholder="Plot Area (Sq. Ft.)" value={form.plot_area} onChange={(e) => update('plot_area', e.target.value)} className="px-3.5 py-2.5 border border-[#E5E7EB] bg-[#FAF8F2]" />
          <input placeholder="Built-Up Area (Sq. Ft.)" value={form.built_up_area} onChange={(e) => update('built_up_area', e.target.value)} className="px-3.5 py-2.5 border border-[#E5E7EB] bg-[#FAF8F2]" />
        </div>
        <textarea rows={3} placeholder="Additional Requirements" value={form.notes} onChange={(e) => update('notes', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#E5E7EB] bg-[#FAF8F2]" />
        {error && <p className="text-xs text-[#DC2626]">{error}</p>}
        <button type="submit" disabled={loading} className="px-6 py-3 bg-[#12372A] text-[#FAF8F2] text-xs font-semibold uppercase tracking-wider">
          {loading ? 'Submitting...' : 'Submit Customer Lead'}
        </button>
      </form>
    </div>
  );
}
