import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ShieldCheck, IndianRupee, Clock } from 'lucide-react';
import PageHero from '../components/PageHero';

export default function WhyChooseUsPage() {
  return (
    <>
      <Helmet>
        <title>Why Choose Us | ULTIMA BUILDERS</title>
        <meta name="description" content="Discover the ULTIMA Advantage: 25 years of experience, 10-year structural warranty, ₹20,000 monthly rent delay compensation, and on-time delivery." />
      </Helmet>

      <PageHero
        label="THE ULTIMA ADVANTAGE"
        title="Experience the Difference in Every Detail."
        description="Our commitments to structural durability, timely delivery, and transparent coordination."
      />

      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-[#050522] text-[#F7F7F9] border border-[#C9A66B]/40">
            <ShieldCheck className="w-8 h-8 text-[#C9A66B] mb-4" />
            <h2 className="font-editorial text-3xl mb-3">10-Year Structural Warranty</h2>
            <p className="text-sm text-[#E8E0D2]/80 leading-relaxed mb-5">
              Long-term structural assurance in accordance with the company&apos;s approved warranty terms.
            </p>
            <Link to="/warranty-policy" className="text-xs font-nav uppercase tracking-wider text-[#C9A66B] underline">
              View Warranty Policy
            </Link>
          </div>

          <div className="p-8 bg-[#050522] text-[#F7F7F9] border border-[#C9A66B]/40">
            <IndianRupee className="w-8 h-8 text-[#C9A66B] mb-4" />
            <h2 className="font-editorial text-3xl mb-3">₹20,000 Monthly Rent Compensation</h2>
            <p className="text-sm text-[#E8E0D2]/80 leading-relaxed mb-5">
              Eligible customers may receive ₹20,000 monthly rent compensation in the event of qualifying
              construction delays, subject to approved contractual conditions.
            </p>
            <Link to="/delay-compensation-policy" className="text-xs font-nav uppercase tracking-wider text-[#C9A66B] underline">
              View Delay Compensation Policy
            </Link>
          </div>

          <div className="p-8 bg-[#050522] text-[#F7F7F9] border border-[#C9A66B]/40">
            <Clock className="w-8 h-8 text-[#C9A66B] mb-4" />
            <h2 className="font-editorial text-3xl mb-3">Guaranteed On-Time Delivery</h2>
            <p className="text-sm text-[#E8E0D2]/80 leading-relaxed mb-5">
              A commitment to completing projects within agreed contractual timelines.
            </p>
            <Link to="/terms-and-conditions" className="text-xs font-nav uppercase tracking-wider text-[#C9A66B] underline">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
