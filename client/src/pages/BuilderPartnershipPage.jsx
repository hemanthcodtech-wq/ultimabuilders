import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/PageHero';

const BUILDER_STEPS = [
  'Submit Registration',
  'Company Verification',
  'Review Partnership Agreement',
  'Approved Security Deposit Payment',
  'Receive Relevant Project Opportunities',
  'Submit Construction Quotations',
  'Project Allocation',
  'Construction Execution',
  'Quality Inspection and Handover',
];

export default function BuilderPartnershipPage() {
  return (
    <>
      <Helmet>
        <title>Builder Partnership | ULTIMA BUILDERS</title>
        <meta name="description" content="Join the ULTIMA BUILDERS builder network. Area-based project opportunities, quality standards, and ₹1,00,000 refundable security deposit." />
      </Helmet>

      <PageHero
        label="BUILDER PARTNERSHIP"
        title="Join Our Builder Network and Get More Construction Projects!"
        description="Collaborate with ULTIMA BUILDERS through a structured construction partnership focused on quality, professionalism and project execution."
      />

      <section className="py-20 bg-[#FAF8F2]">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 bg-[#09251B] text-[#FAF8F2] border border-[#C5A46D]/40">
              <p className="font-nav text-xs uppercase tracking-wider text-[#C5A46D]">
                Registration & Security Deposit
              </p>
              <h2 className="font-editorial text-3xl mt-2 mb-4">₹1,00,000 Refundable Security Deposit</h2>
              <p className="text-sm text-[#E8E0D2]/85 leading-relaxed mb-5">
                Builders must pay a ₹1,00,000 refundable security deposit at the approved registration
                stage. The security deposit is refundable subject to company terms and conditions and
                completion of contractual obligations.
              </p>
              <Link to="/refund-policy" className="text-xs font-nav uppercase tracking-wider text-[#C5A46D] underline">
                View Deposit & Refund Policy →
              </Link>
            </div>

            <div className="p-8 bg-white border border-[#DDD8CE]">
              <p className="font-nav text-xs uppercase tracking-wider text-[#C5A46D]">
                Standards & Quality Control
              </p>
              <h2 className="font-editorial text-3xl text-[#12372A] mt-2 mb-4">
                Prescribed Construction Standards
              </h2>
              <ul className="space-y-2.5 text-sm text-[#252A28]/80">
                <li>• Execute construction according to company-prescribed standards and specifications.</li>
                <li>• All work is subject to inspections by the company&apos;s quality control team.</li>
                <li>• Use company-approved construction materials, cement, and steel brands.</li>
                <li>• Maintain timely project completion and structural durability.</li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className="font-editorial text-3xl text-[#12372A] mb-6">
              Builder Partnership Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {BUILDER_STEPS.map((step, i) => (
                <div key={step} className="p-5 bg-white border border-[#DDD8CE]">
                  <span className="font-nav text-xs text-[#C5A46D]">0{i + 1}</span>
                  <p className="font-editorial text-xl text-[#12372A] mt-1">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Link
              to="/builder/register"
              className="inline-block px-8 py-4 bg-[#C5A46D] text-[#09251B] font-nav text-xs font-semibold uppercase tracking-wider hover:bg-[#b5935c]"
            >
              Register as a Builder
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
