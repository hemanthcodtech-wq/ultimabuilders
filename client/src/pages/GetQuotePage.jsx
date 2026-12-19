import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import { PACKAGES } from '../data/siteData';
import { API_BASE, postJson } from '../lib/api';

export default function GetQuotePage() {
  const [step, setStep] = useState(1);
  const [submittedRef, setSubmittedRef] = useState(null);
  const [territories, setTerritories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${API_BASE}/territories`)
      .then((r) => r.json())
      .then((d) => setTerritories(Array.isArray(d) ? d : []))
      .catch(() => setTerritories([]));
  }, []);
  const [form, setForm] = useState({
    propertyType: 'Independent House',
    location: '',
    plotArea: '',
    builtUpArea: '',
    floors: 'G + 1',
    package: 'Premium',
    style: 'Contemporary',
    budget: '',
    startDate: '',
    notes: '',
    fullName: '',
    mobile: '',
    email: '',
    contactMethod: 'Phone',
    consent: false,
  });

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await postJson('/enquiries', form);
      setSubmittedRef(res.referenceId);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Construction Enquiry | ULTIMA BUILDERS</title>
      </Helmet>

      <PageHero
        label="CONSTRUCTION ENQUIRY"
        title="Start Your Construction Journey."
        description="Share your plot details and preferences to receive a structured consultation and approved quotation."
      />

      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-3xl mx-auto px-6">
          {submittedRef ? (
            <div className="p-10 bg-white border border-[#C9A66B] text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#111133] mx-auto" />
              <p className="font-nav text-xs uppercase tracking-widest text-[#C9A66B]">
                Reference: {submittedRef}
              </p>
              <h2 className="font-editorial text-3xl text-[#111133]">
                Thank You for Choosing ULTIMA BUILDERS
              </h2>
              <p className="text-sm text-[#252A28]/80">
                Our team will contact you to discuss your construction requirements.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-[#DDD8CE] p-6 md:p-10 space-y-6 font-ui">
              <div className="flex items-center justify-between border-b border-[#DDD8CE] pb-4 text-xs font-nav uppercase tracking-wider">
                <span className="text-[#C9A66B] font-semibold">Step {step} of 4</span>
                <span className="text-[#252A28]/60">
                  {step === 1 && 'Property Information'}
                  {step === 2 && 'Construction Preferences'}
                  {step === 3 && 'Customer Information'}
                  {step === 4 && 'Review & Submit'}
                </span>
              </div>

              {step === 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase mb-1.5">Property Type</label>
                    <select value={form.propertyType} onChange={(e) => update('propertyType', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm">
                      <option>Independent House</option>
                      <option>Luxury Villa</option>
                      <option>Duplex House</option>
                      <option>Commercial Building</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase mb-1.5">Construction Location *</label>
                    <select required value={form.location} onChange={(e) => update('location', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm">
                      <option value="">Select Territory / Location</option>
                      {territories.map((t) => (
                        <option key={t.id} value={`${t.area_name}, ${t.city}, ${t.state} (${t.territory_code})`}>
                          {t.area_name} — {t.city}, {t.state} ({t.territory_code})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase mb-1.5">Plot Area (Sq. Ft.)</label>
                    <input value={form.plotArea} onChange={(e) => update('plotArea', e.target.value)} placeholder="e.g. 2400" className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase mb-1.5">Proposed Built-Up Area (Sq. Ft.)</label>
                    <input value={form.builtUpArea} onChange={(e) => update('builtUpArea', e.target.value)} placeholder="e.g. 2000" className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase mb-1.5">Preferred Package</label>
                    <select value={form.package} onChange={(e) => update('package', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm">
                      {PACKAGES.map((p) => <option key={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase mb-1.5">Architectural Style</label>
                    <input value={form.style} onChange={(e) => update('style', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase mb-1.5">Additional Requirements</label>
                    <textarea rows={3} value={form.notes} onChange={(e) => update('notes', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase mb-1.5">Full Name *</label>
                    <input required value={form.fullName} onChange={(e) => update('fullName', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase mb-1.5">Mobile Number *</label>
                    <input required type="tel" inputMode="numeric" maxLength={10} pattern="\d{10}" title="Please enter a valid 10-digit mobile number" value={form.mobile} onChange={(e) => update('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase mb-1.5">Email Address *</label>
                    <input required type="email" value={form.email} onChange={(e) => update('email', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase mb-1.5">Preferred Contact Method</label>
                    <select value={form.contactMethod} onChange={(e) => update('contactMethod', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm">
                      <option>Phone</option>
                      <option>WhatsApp</option>
                      <option>Email</option>
                    </select>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4 text-sm">
                  <div className="p-4 bg-[#F7F7F9] border border-[#DDD8CE] space-y-1.5">
                    <p><strong>Property:</strong> {form.propertyType} ({form.location || 'Not specified'})</p>
                    <p><strong>Package:</strong> {form.package}</p>
                    <p><strong>Contact:</strong> {form.fullName} • {form.mobile} • {form.email}</p>
                  </div>
                  <label className="flex items-start gap-2.5 text-xs text-[#252A28]/80">
                    <input required type="checkbox" checked={form.consent} onChange={(e) => update('consent', e.target.checked)} className="mt-0.5" />
                    <span>I agree to the Privacy Policy and consent to ULTIMA BUILDERS contacting me regarding this enquiry.</span>
                  </label>
                </div>
              )}

              {error && <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-3">{error}</p>}
              <div className="flex justify-between pt-4 border-t border-[#DDD8CE]">
                {step > 1 ? (
                  <button type="button" onClick={() => setStep((s) => s - 1)} className="px-6 py-2.5 border border-[#111133] text-[#111133] font-nav text-xs uppercase tracking-wider">
                    Back
                  </button>
                ) : <div />}
                {step < 4 ? (
                  <button type="button" onClick={() => setStep((s) => s + 1)} className="px-6 py-2.5 bg-[#111133] text-[#F7F7F9] font-nav text-xs uppercase tracking-wider">
                    Continue
                  </button>
                ) : (
                  <button type="submit" disabled={loading} className="px-7 py-3 bg-[#C9A66B] text-[#050522] font-nav text-xs font-semibold uppercase tracking-wider disabled:opacity-60">
                    {loading ? 'Submitting...' : 'Submit Construction Enquiry'}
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
