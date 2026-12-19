import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Info } from 'lucide-react';
import PageHero from '../components/PageHero';

const ONBOARDING_STEPS = [
  'Submit Application',
  'Company Review',
  'Territory Discussion',
  'Agreement Review',
  'Approved Franchise Fee Payment',
  'Office Setup and Onboarding',
  'Begin Business Operations',
];

export default function FranchisePage() {
  const [projectValue, setProjectValue] = useState(5000000);
  const [source, setSource] = useState('territory');

  const rate = source === 'territory' ? 0.05 : 0.07;
  const illustrativeCommission = (Number(projectValue) || 0) * rate;

  return (
    <>
      <Helmet>
        <title>Franchise Opportunity | ULTIMA BUILDERS</title>
        <meta name="description" content="Become an ULTIMA BUILDERS franchise partner. ₹2,00,000 franchise fee, 1,000 sq. ft. office space, 5% territory and 7% independent commission." />
      </Helmet>

      <PageHero
        label="FRANCHISE OPPORTUNITY"
        title="Become Our Franchise Partner and Grow Together!"
        description="Explore an opportunity to build your business within the ULTIMA BUILDERS construction network."
      />

      {/* Requirements & Commission */}
      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 bg-white border border-[#DDD8CE]">
              <p className="font-nav text-xs uppercase tracking-wider text-[#C9A66B]">Franchise Fee</p>
              <p className="font-editorial text-4xl text-[#111133] mt-2">₹2,00,000</p>
              <p className="text-xs text-[#252A28]/75 mt-3">
                Distinct from office setup and ongoing operational expenses, which are managed by the partner.
              </p>
            </div>
            <div className="p-8 bg-white border border-[#DDD8CE]">
              <p className="font-nav text-xs uppercase tracking-wider text-[#C9A66B]">Minimum Office Space</p>
              <p className="font-editorial text-4xl text-[#111133] mt-2">1,000 Sq. Ft.</p>
              <p className="text-xs text-[#252A28]/75 mt-3">
                Commercial or residential area. Office maintenance and operational expenses are partner-managed.
              </p>
            </div>
            <div className="p-8 bg-[#050522] text-[#F7F7F9] border border-[#C9A66B]/40">
              <p className="font-nav text-xs uppercase tracking-wider text-[#C9A66B]">Commission Structure</p>
              <p className="font-editorial text-3xl mt-2">5% Territory / 7% Independent</p>
              <p className="text-xs text-[#E8E0D2]/80 mt-3">
                Subject to the approved franchise agreement, eligibility, and payment terms.
              </p>
            </div>
          </div>

          {/* Interactive Commission Calculator */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#F0EEE8] border border-[#DDD8CE] p-6 md:p-10">
            <div className="lg:col-span-7 space-y-5 font-ui">
              <p className="font-nav text-xs uppercase tracking-[0.2em] text-[#C9A66B]">
                Illustrative Tool
              </p>
              <h2 className="font-editorial text-3xl text-[#111133]">
                Franchise Commission Calculator
              </h2>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-2">
                  Eligible Project Value (₹)
                </label>
                <input
                  type="number"
                  value={projectValue}
                  onChange={(e) => setProjectValue(e.target.value)}
                  className="w-full px-4 py-3 border border-[#DDD8CE] bg-white text-sm focus:outline-none focus:border-[#C9A66B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-2">
                  Business Source
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSource('territory')}
                    className={`p-3.5 border text-left text-sm ${
                      source === 'territory'
                        ? 'bg-[#111133] text-[#F7F7F9] border-[#111133]'
                        : 'bg-white text-[#252A28] border-[#DDD8CE]'
                    }`}
                  >
                    Territory-Generated Business (5%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSource('independent')}
                    className={`p-3.5 border text-left text-sm ${
                      source === 'independent'
                        ? 'bg-[#111133] text-[#F7F7F9] border-[#111133]'
                        : 'bg-white text-[#252A28] border-[#DDD8CE]'
                    }`}
                  >
                    Independently Generated (7%)
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#050522] text-[#F7F7F9] p-6 md:p-8 flex flex-col justify-between">
              <div>
                <p className="font-nav text-xs uppercase tracking-wider text-[#C9A66B]">
                  Illustrative Gross Commission
                </p>
                <p className="font-editorial text-4xl md:text-5xl text-[#C9A66B] mt-3">
                  ₹{illustrativeCommission.toLocaleString('en-IN')}
                </p>
                <div className="mt-5 flex items-start gap-2.5 text-xs text-[#E8E0D2]/80 leading-relaxed">
                  <Info className="w-4 h-4 text-[#C9A66B] shrink-0 mt-0.5" />
                  <span>
                    These figures are illustrative gross commissions only, not guaranteed income,
                    business volume, or profit.
                  </span>
                </div>
              </div>
              <Link
                to="/franchise/apply"
                className="mt-6 block text-center py-3.5 bg-[#C9A66B] text-[#050522] font-nav text-xs font-semibold uppercase tracking-wider hover:bg-[#b5935c]"
              >
                Apply for Franchise
              </Link>
            </div>
          </div>

          {/* Proposed Onboarding Process */}
          <div>
            <h2 className="font-editorial text-3xl text-[#111133] mb-6">
              Proposed Franchise Application Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ONBOARDING_STEPS.map((step, i) => (
                <div key={step} className="p-5 bg-white border border-[#DDD8CE]">
                  <span className="font-nav text-xs text-[#C9A66B]">0{i + 1}</span>
                  <p className="font-editorial text-xl text-[#111133] mt-1">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
