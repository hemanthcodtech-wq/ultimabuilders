import { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import { API_BASE, postFormData } from '../lib/api';

export default function BuilderRegisterPage() {
  const [step, setStep] = useState(1);
  const [refId, setRefId] = useState(null);
  const [files, setFiles] = useState([]);
  const [territories, setTerritories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    companyName: '',
    experienceYears: '',
    city: '',
    state: '',
    depositAck: false,
    consent: false,
  });

  useEffect(() => {
    fetch(`${API_BASE}/territories`)
      .then((r) => r.json())
      .then((d) => setTerritories(Array.isArray(d) ? d : []))
      .catch(() => setTerritories([]));
  }, []);

  const states = useMemo(() => [...new Set(territories.map((t) => t.state))], [territories]);
  const cities = useMemo(
    () => [...new Set(territories.filter((t) => !form.state || t.state === form.state).map((t) => t.city))],
    [territories, form.state]
  );

  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, String(v)));
      Array.from(files).forEach((file) => fd.append('portfolio', file));
      const res = await postFormData('/builder-registrations', fd);
      setRefId(res.referenceId);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Builder Registration | ULTIMA BUILDERS</title>
      </Helmet>

      <PageHero
        label="BUILDER REGISTRATION"
        title="Register as a Builder Partner."
        description="Submit your company profile and operating areas for verification by ULTIMA BUILDERS."
      />

      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-3xl mx-auto px-6">
          {refId ? (
            <div className="p-10 bg-white border border-[#C9A66B] text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#111133] mx-auto" />
              <p className="font-nav text-xs uppercase tracking-widest text-[#C9A66B]">Reference: {refId}</p>
              <h2 className="font-editorial text-3xl text-[#111133]">Registration Submitted</h2>
              <p className="text-sm text-[#252A28]/80">
                Thank you for registering with ULTIMA BUILDERS. Our verification team will review your
                details and contact you regarding the next steps.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-[#DDD8CE] p-6 md:p-10 space-y-6 font-ui">
              <div className="flex justify-between border-b border-[#DDD8CE] pb-4 text-xs font-nav uppercase tracking-wider">
                <span className="text-[#C9A66B] font-semibold">Step {step} of 3</span>
                <span className="text-[#252A28]/60">
                  {step === 1 && 'Contact & Company'}
                  {step === 2 && 'Operating Area & Deposit'}
                  {step === 3 && 'Review & Submit'}
                </span>
              </div>

              {step === 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input required placeholder="Full Name *" value={form.fullName} onChange={(e) => update('fullName', e.target.value)} className="px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  <input required type="tel" inputMode="numeric" maxLength={10} pattern="\d{10}" title="Please enter a valid 10-digit phone number" placeholder="Phone Number (10 digits) *" value={form.phone} onChange={(e) => update('phone', e.target.value.replace(/\D/g, '').slice(0, 10))} className="px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  <input required type="email" placeholder="Email Address *" value={form.email} onChange={(e) => update('email', e.target.value)} className="px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  <input required placeholder="Builder / Company Name *" value={form.companyName} onChange={(e) => update('companyName', e.target.value)} className="px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <select value={form.state} onChange={(e) => setForm((p) => ({ ...p, state: e.target.value, city: '' }))} className="px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm">
                      <option value="">Select Operating State</option>
                      {states.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <select value={form.city} onChange={(e) => update('city', e.target.value)} className="px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm">
                      <option value="">Select Operating City</option>
                      {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase mb-1.5">
                      Project Portfolio / Licences (Images or PDF, max 5 files)
                    </label>
                    <input
                      type="file"
                      multiple
                      accept="image/*,.pdf"
                      onChange={(e) => setFiles(e.target.files || [])}
                      className="w-full px-3 py-2 border border-[#DDD8CE] bg-[#F7F7F9] text-xs"
                    />
                  </div>
                  <label className="flex items-start gap-2.5 text-xs">
                    <input required type="checkbox" checked={form.depositAck} onChange={(e) => update('depositAck', e.target.checked)} className="mt-0.5" />
                    <span>I acknowledge the ₹1,00,000 refundable security deposit requirement at the approved registration stage, subject to company terms and conditions.</span>
                  </label>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4 text-sm">
                  <div className="p-4 bg-[#F7F7F9] border border-[#DDD8CE] space-y-1">
                    <p><strong>Builder:</strong> {form.companyName} ({form.fullName})</p>
                    <p><strong>Operating Area:</strong> {form.city}, {form.state}</p>
                  </div>
                  <label className="flex items-start gap-2.5 text-xs">
                    <input required type="checkbox" checked={form.consent} onChange={(e) => update('consent', e.target.checked)} className="mt-0.5" />
                    <span>I consent to ULTIMA BUILDERS verifying my registration details in accordance with the Privacy Policy.</span>
                  </label>
                </div>
              )}

              {error && <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-3">{error}</p>}
              <div className="flex justify-between pt-4 border-t border-[#DDD8CE]">
                {step > 1 ? (
                  <button type="button" onClick={() => setStep((s) => s - 1)} className="px-6 py-2.5 border border-[#111133] text-[#111133] font-nav text-xs uppercase tracking-wider">Back</button>
                ) : <div />}
                {step < 3 ? (
                  <button type="button" onClick={() => setStep((s) => s + 1)} className="px-6 py-2.5 bg-[#111133] text-[#F7F7F9] font-nav text-xs uppercase tracking-wider">Continue</button>
                ) : (
                  <button type="submit" disabled={loading} className="px-7 py-3 bg-[#C9A66B] text-[#050522] font-nav text-xs font-semibold uppercase tracking-wider disabled:opacity-60">
                    {loading ? 'Submitting...' : 'Submit Registration'}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
