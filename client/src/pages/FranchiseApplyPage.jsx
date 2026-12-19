import { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import { API_BASE, postJson } from '../lib/api';

export default function FranchiseApplyPage() {
  const [step, setStep] = useState(1);
  const [refId, setRefId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [territories, setTerritories] = useState([]);
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    occupation: '',
    experience: '',
    state: '',
    district: '',
    city: '',
    territory: '',
    officeSpace: '',
    officeAreaType: 'Commercial',
    feeAck: false,
    consent: false,
  });

  useEffect(() => {
    fetch(`${API_BASE}/territories`)
      .then((r) => r.json())
      .then((d) => setTerritories(Array.isArray(d) ? d : []))
      .catch(() => setTerritories([]));
  }, []);

  const states = useMemo(() => [...new Set(territories.map((t) => t.state))], [territories]);
  const districts = useMemo(
    () => [...new Set(territories.filter((t) => !form.state || t.state === form.state).map((t) => t.district))],
    [territories, form.state]
  );
  const cities = useMemo(
    () => [...new Set(territories.filter((t) => (!form.state || t.state === form.state) && (!form.district || t.district === form.district)).map((t) => t.city))],
    [territories, form.state, form.district]
  );
  const areas = useMemo(
    () => territories.filter((t) => (!form.state || t.state === form.state) && (!form.district || t.district === form.district) && (!form.city || t.city === form.city)),
    [territories, form.state, form.district, form.city]
  );

  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await postJson('/franchise-applications', form);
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
        <title>Franchise Application | ULTIMA BUILDERS</title>
      </Helmet>

      <PageHero
        label="FRANCHISE APPLICATION"
        title="Apply to Become a Franchise Partner."
        description="Applications are reviewed by ULTIMA BUILDERS. No franchise fees are collected prior to the approved onboarding stage."
      />

      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-3xl mx-auto px-6">
          {refId ? (
            <div className="p-10 bg-white border border-[#C9A66B] text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#111133] mx-auto" />
              <p className="font-nav text-xs uppercase tracking-widest text-[#C9A66B]">Reference: {refId}</p>
              <h2 className="font-editorial text-3xl text-[#111133]">Application Submitted</h2>
              <p className="text-sm text-[#252A28]/80">
                Thank you for applying for an ULTIMA BUILDERS franchise. Our team will review your
                application and contact you for territory discussion.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-[#DDD8CE] p-6 md:p-10 space-y-6 font-ui">
              <div className="flex justify-between border-b border-[#DDD8CE] pb-4 text-xs font-nav uppercase tracking-wider">
                <span className="text-[#C9A66B] font-semibold">Step {step} of 4</span>
                <span className="text-[#252A28]/60">
                  {step === 1 && 'Personal Information'}
                  {step === 2 && 'Business & Territory'}
                  {step === 3 && 'Office & Investment'}
                  {step === 4 && 'Review & Submit'}
                </span>
              </div>

              {step === 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input required placeholder="Full Name *" value={form.fullName} onChange={(e) => update('fullName', e.target.value)} className="px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  <input required type="tel" inputMode="numeric" maxLength={10} pattern="\d{10}" title="Please enter a valid 10-digit mobile number" placeholder="Mobile Number (10 digits) *" value={form.mobile} onChange={(e) => update('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))} className="px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  <input required type="email" placeholder="Email Address *" value={form.email} onChange={(e) => update('email', e.target.value)} className="px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  <input placeholder="Current Occupation" value={form.occupation} onChange={(e) => update('occupation', e.target.value)} className="px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                </div>
              )}

              {step === 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select value={form.state} onChange={(e) => setForm((p) => ({ ...p, state: e.target.value, district: '', city: '', territory: '' }))} className="px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm">
                    <option value="">Select Preferred State</option>
                    {states.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <select value={form.district} onChange={(e) => setForm((p) => ({ ...p, district: e.target.value, city: '', territory: '' }))} className="px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm">
                    <option value="">Select Preferred District</option>
                    {districts.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                  <select value={form.city} onChange={(e) => setForm((p) => ({ ...p, city: e.target.value, territory: '' }))} className="px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm">
                    <option value="">Select Preferred City</option>
                    {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <select value={form.territory} onChange={(e) => update('territory', e.target.value)} className="px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm">
                    <option value="">Select Preferred Territory</option>
                    {areas.map((a) => <option key={a.id} value={`${a.area_name} (${a.territory_code})`}>{a.area_name} ({a.territory_code})</option>)}
                  </select>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <input placeholder="Available Office Space (Minimum 1,000 Sq. Ft.)" value={form.officeSpace} onChange={(e) => update('officeSpace', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  <select value={form.officeAreaType} onChange={(e) => update('officeAreaType', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm">
                    <option>Commercial Area</option>
                    <option>Residential Area</option>
                  </select>
                  <label className="flex items-start gap-2.5 text-xs">
                    <input required type="checkbox" checked={form.feeAck} onChange={(e) => update('feeAck', e.target.checked)} className="mt-0.5" />
                    <span>I acknowledge the ₹2,00,000 franchise fee and that office setup and operational expenses are separate.</span>
                  </label>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4 text-sm">
                  <div className="p-4 bg-[#F7F7F9] border border-[#DDD8CE] space-y-1">
                    <p><strong>Applicant:</strong> {form.fullName} ({form.mobile})</p>
                    <p><strong>Territory:</strong> {form.city}, {form.district}, {form.state}</p>
                    <p><strong>Office:</strong> {form.officeSpace || 'Not specified'} ({form.officeAreaType})</p>
                  </div>
                  <label className="flex items-start gap-2.5 text-xs">
                    <input required type="checkbox" checked={form.consent} onChange={(e) => update('consent', e.target.checked)} className="mt-0.5" />
                    <span>I consent to ULTIMA BUILDERS reviewing my franchise application in accordance with the Privacy Policy.</span>
                  </label>
                </div>
              )}

              {error && <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-3">{error}</p>}
              <div className="flex justify-between pt-4 border-t border-[#DDD8CE]">
                {step > 1 ? (
                  <button type="button" onClick={() => setStep((s) => s - 1)} className="px-6 py-2.5 border border-[#111133] text-[#111133] font-nav text-xs uppercase tracking-wider">Back</button>
                ) : <div />}
                {step < 4 ? (
                  <button type="button" onClick={() => setStep((s) => s + 1)} className="px-6 py-2.5 bg-[#111133] text-[#F7F7F9] font-nav text-xs uppercase tracking-wider">Continue</button>
                ) : (
                  <button type="submit" disabled={loading} className="px-7 py-3 bg-[#C9A66B] text-[#050522] font-nav text-xs font-semibold uppercase tracking-wider disabled:opacity-60">
                    {loading ? 'Submitting...' : 'Submit Application'}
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
