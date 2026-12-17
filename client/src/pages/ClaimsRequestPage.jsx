import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import { postFormData } from '../lib/api';

export default function ClaimsRequestPage() {
  const [form, setForm] = useState({
    claim_type: '10-Year Structural Warranty',
    customer_name: '',
    mobile: '',
    email: '',
    project_code: '',
    description: '',
  });
  const [images, setImages] = useState([null, null, null, null, null]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [claimCode, setClaimCode] = useState('');

  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const updateImage = (idx, file) =>
    setImages((prev) => prev.map((item, i) => (i === idx ? file || null : item)));

  const selectedImages = images.filter(Boolean);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (selectedImages.length < 3 || selectedImages.length > 5) {
      setError('Please upload at least 3 and at most 5 supporting images.');
      return;
    }
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      selectedImages.forEach((file) => fd.append('images', file));
      const res = await postFormData('/claims', fd);
      setClaimCode(res.claimCode);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Claims Request | ULTIMA BUILDERS</title>
      </Helmet>

      <PageHero
        label="WARRANTY & COMPENSATION"
        title="Submit a Claims Request."
        description="Submit a 10-Year Structural Warranty or ₹20,000 Monthly Delay Compensation claim with supporting photographs."
      />

      <section className="py-20 bg-[#FAF8F2]">
        <div className="max-w-3xl mx-auto px-6">
          {claimCode ? (
            <div className="p-10 bg-white border border-[#C5A46D] text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#12372A] mx-auto" />
              <p className="font-nav text-xs uppercase tracking-widest text-[#C5A46D]">
                Claim Reference: {claimCode}
              </p>
              <h2 className="font-editorial text-3xl text-[#12372A]">Claim Request Submitted</h2>
              <p className="text-sm text-[#252A28]/80">
                Our team will review your supporting photographs and contact you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-[#DDD8CE] p-6 md:p-10 space-y-5 font-ui text-sm">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#12372A] mb-1.5">
                  Claim Type *
                </label>
                <select
                  value={form.claim_type}
                  onChange={(e) => update('claim_type', e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#FAF8F2]"
                >
                  <option>10-Year Structural Warranty</option>
                  <option>₹20,000 Monthly Delay Compensation</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#12372A] mb-1.5">
                    Customer Name *
                  </label>
                  <input required value={form.customer_name} onChange={(e) => update('customer_name', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#FAF8F2]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#12372A] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    required
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    pattern="\d{10}"
                    title="Please enter a valid 10-digit mobile number"
                    value={form.mobile}
                    onChange={(e) => update('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))}
                    className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#FAF8F2]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#12372A] mb-1.5">
                    Email Address
                  </label>
                  <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#FAF8F2]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#12372A] mb-1.5">
                    Project Code (e.g. PRJ-101)
                  </label>
                  <input value={form.project_code} onChange={(e) => update('project_code', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#FAF8F2]" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#12372A] mb-1.5">
                  Issue / Delay Description *
                </label>
                <textarea required rows={4} value={form.description} onChange={(e) => update('description', e.target.value)} className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#FAF8F2]" />
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#12372A]">
                  Supporting Site Images * (Minimum 3, Maximum 5 images)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <div key={idx} className="p-3 border border-[#DDD8CE] bg-[#FAF8F2]">
                      <label className="block text-[11px] font-semibold uppercase text-[#12372A] mb-1">
                        Image {idx + 1} {idx < 3 ? '*' : '(Optional)'}
                      </label>
                      <input
                        required={idx < 3}
                        type="file"
                        accept="image/*"
                        onChange={(e) => updateImage(idx, e.target.files?.[0])}
                        className="w-full text-xs"
                      />
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-[#64748B]">
                  Selected: {selectedImages.length} / 5 images (at least 3 required)
                </p>
              </div>

              {error && <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-3">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3.5 bg-[#12372A] text-[#FAF8F2] font-nav text-xs font-semibold uppercase tracking-wider hover:bg-[#09251B] disabled:opacity-50"
              >
                {loading ? 'Submitting Claim...' : 'Submit Claims Request'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
