import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ChevronDown } from 'lucide-react';
import PageHero from '../components/PageHero';
import { FAQS } from '../data/siteData';

export default function FaqsPage() {
  const [tab, setTab] = useState('customer');
  const [openIdx, setOpenIdx] = useState(0);

  const items = FAQS[tab] || [];

  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions | ULTIMA BUILDERS</title>
      </Helmet>

      <PageHero
        label="FREQUENTLY ASKED QUESTIONS"
        title="Clarity in Every Commitment."
        description="Find answers regarding construction services, franchise opportunities, and builder partnerships."
      />

      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-wrap gap-2 mb-10">
            {[
              { id: 'customer', label: 'Customer FAQs' },
              { id: 'franchise', label: 'Franchise FAQs' },
              { id: 'builder', label: 'Builder FAQs' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTab(t.id);
                  setOpenIdx(0);
                }}
                className={`px-5 py-2.5 font-nav text-xs uppercase tracking-wider border ${
                  tab === t.id
                    ? 'bg-[#111133] text-[#F7F7F9] border-[#111133]'
                    : 'bg-white text-[#252A28] border-[#DDD8CE]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {items.map((item, i) => (
              <div key={item.q} className="bg-white border border-[#DDD8CE]">
                <button
                  type="button"
                  onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-editorial text-xl text-[#111133]">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#C9A66B] shrink-0 transition-transform ${
                      openIdx === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openIdx === i && (
                  <div className="px-5 pb-5 text-sm text-[#252A28]/80 leading-relaxed border-t border-[#DDD8CE]/60 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
