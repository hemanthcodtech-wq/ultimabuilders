import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { API_BASE } from '../../lib/api';

export default function BuilderSubmitQuotation() {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [areaSqft, setAreaSqft] = useState('');
  const [ratePerSqft, setRatePerSqft] = useState('');
  const [durationDays, setDurationDays] = useState('180');
  const [remarks, setRemarks] = useState('');
  const [documentFile, setDocumentFile] = useState(null);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submittedCode, setSubmittedCode] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('ultima_token');
    fetch(`${API_BASE}/builder/available-projects/${projectId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => {
        setProject(d);
        const numericArea = parseFloat(String(d.built_up_area || '').replace(/[^0-9.]/g, '')) || '';
        setAreaSqft(String(numericArea));
      });
  }, [projectId]);

  const totalValue = (Number(areaSqft) || 0) * (Number(ratePerSqft) || 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('ultima_token');
      const fd = new FormData();
      fd.append('project_id', String(projectId));
      fd.append('area_sqft', String(areaSqft));
      fd.append('rate_per_sqft', String(ratePerSqft));
      fd.append('total_value', String(totalValue));
      fd.append('duration_days', String(durationDays));
      fd.append('remarks', remarks);
      fd.append('status', 'Submitted');
      if (documentFile) fd.append('document', documentFile);

      const res = await fetch(`${API_BASE}/builder/quotations`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit quotation');
      setSubmittedCode(data.quotation_code);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (submittedCode) {
    return (
      <div className="max-w-xl bg-white border border-[#C9A66B] p-8 text-center space-y-3">
        <CheckCircle2 className="w-10 h-10 text-[#111133] mx-auto" />
        <p className="text-xs uppercase tracking-widest text-[#C9A66B]">Quotation Ref: {submittedCode}</p>
        <h2 className="font-nav text-xl font-bold text-[#111133]">Quotation Submitted</h2>
        <p className="text-xs text-[#64748B]">
          Your quotation has been sent to ULTIMA BUILDERS for review.
        </p>
        <Link to="/builder/quotations" className="inline-block px-5 py-2.5 bg-[#111133] text-[#F7F7F9] text-xs font-semibold">
          View My Quotations
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-nav text-2xl font-bold text-[#111133]">Submit Construction Quotation</h1>
        <p className="text-xs text-[#64748B] mt-1">
          {project ? `${project.project_code} — ${project.project_name} (${project.location})` : 'Loading project...'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-[#E5E7EB] p-6 space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block font-semibold uppercase mb-1.5">Built-Up Area (Sq. Ft.) *</label>
            <input required type="number" value={areaSqft} onChange={(e) => setAreaSqft(e.target.value)} className="w-full px-3 py-2 border border-[#E5E7EB] bg-[#F7F7F9]" />
          </div>
          <div>
            <label className="block font-semibold uppercase mb-1.5">Rate per Sq. Ft. (₹) *</label>
            <input required type="number" value={ratePerSqft} onChange={(e) => setRatePerSqft(e.target.value)} className="w-full px-3 py-2 border border-[#E5E7EB] bg-[#F7F7F9]" />
          </div>
          <div>
            <label className="block font-semibold uppercase mb-1.5">Duration (Days) *</label>
            <input required type="number" value={durationDays} onChange={(e) => setDurationDays(e.target.value)} className="w-full px-3 py-2 border border-[#E5E7EB] bg-[#F7F7F9]" />
          </div>
        </div>

        <div className="p-4 bg-[#F7F7F9] border border-[#E5E7EB] flex justify-between items-center">
          <span className="font-semibold uppercase text-[#64748B]">Total Quotation Value</span>
          <span className="font-nav text-lg font-bold text-[#111133]">
            ₹{totalValue.toLocaleString('en-IN')}
          </span>
        </div>

        <div>
          <label className="block font-semibold uppercase mb-1.5">Material Specifications &amp; Remarks</label>
          <textarea rows={4} value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder="Inclusions, exclusions, payment milestones..." className="w-full px-3 py-2 border border-[#E5E7EB] bg-[#F7F7F9]" />
        </div>

        <div>
          <label className="block font-semibold uppercase mb-1.5">Quotation Document / Estimate (PDF or Image)</label>
          <input
            type="file"
            accept=".pdf,image/*"
            onChange={(e) => setDocumentFile(e.target.files?.[0] || null)}
            className="w-full px-3 py-2 border border-[#E5E7EB] bg-[#F7F7F9]"
          />
        </div>

        <label className="flex items-start gap-2 text-xs text-[#252A28]/80">
          <input required type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5" />
          <span>I agree to follow the construction standards, approved materials and quality requirements prescribed by ULTIMA BUILDERS if the project is allocated to me.</span>
        </label>

        {error && <p className="text-xs text-[#DC2626]">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading} className="px-6 py-2.5 bg-[#C9A66B] text-[#050522] font-semibold uppercase tracking-wider disabled:opacity-50">
            {loading ? 'Submitting...' : 'Submit Quotation'}
          </button>
          <Link to="/builder/available-projects" className="px-5 py-2.5 border border-[#E5E7EB] text-[#252A28]">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
