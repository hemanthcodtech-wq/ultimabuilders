import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import { COMPANY } from '../data/siteData';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | ULTIMA BUILDERS</title>
      </Helmet>

      <PageHero
        label="GET IN TOUCH"
        title="Let's Build Something Extraordinary Together."
        description="Reach out for Construction Enquiries, Franchise Enquiries, or Builder Partnership Enquiries."
      />

      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 bg-[#050522] text-[#F7F7F9] border border-[#C9A66B]/40 space-y-5">
              <h2 className="font-editorial text-3xl text-[#C9A66B]">Contact Information</h2>
              <div className="space-y-4 text-sm">
                <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-3 hover:text-[#C9A66B]">
                  <Phone className="w-4 h-4 text-[#C9A66B]" />
                  <span>{COMPANY.phone}</span>
                </a>
                <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 hover:text-[#C9A66B]">
                  <Mail className="w-4 h-4 text-[#C9A66B]" />
                  <span>{COMPANY.email}</span>
                </a>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#C9A66B]" />
                  <span>{COMPANY.locations}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DDD8CE] p-6 md:p-10 font-ui">
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#111133] mx-auto" />
                <h3 className="font-editorial text-3xl text-[#111133]">Enquiry Received</h3>
                <p className="text-sm text-[#252A28]/80">
                  Thank you for contacting ULTIMA BUILDERS. Our team will respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-2">
                      Full Name *
                    </label>
                    <input required type="text" className="w-full px-4 py-3 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-2">
                      Phone Number *
                    </label>
                    <input required type="tel" className="w-full px-4 py-3 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-2">
                      Email Address *
                    </label>
                    <input required type="email" className="w-full px-4 py-3 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-2">
                      Enquiry Type *
                    </label>
                    <select className="w-full px-4 py-3 border border-[#DDD8CE] bg-[#F7F7F9] text-sm">
                      <option>Construction Enquiry</option>
                      <option>Franchise Enquiry</option>
                      <option>Builder Partnership Enquiry</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-2">
                    Message *
                  </label>
                  <textarea required rows={4} className="w-full px-4 py-3 border border-[#DDD8CE] bg-[#F7F7F9] text-sm" />
                </div>
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-[#111133] text-[#F7F7F9] font-nav text-xs uppercase tracking-wider hover:bg-[#050522]"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
