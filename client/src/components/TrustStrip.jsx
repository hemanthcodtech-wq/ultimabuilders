import { Link } from 'react-router-dom';
import { Award, ShieldCheck, IndianRupee, Clock } from 'lucide-react';

const TRUST_ITEMS = [
  {
    icon: Award,
    value: '25 Years',
    label: 'Industry Experience',
  },
  {
    icon: ShieldCheck,
    value: '10 Years',
    label: 'Structural Warranty',
  },
  {
    icon: IndianRupee,
    value: '₹20,000',
    label: 'Monthly Rent Compensation for Eligible Delays',
  },
  {
    icon: Clock,
    value: 'On-Time',
    label: 'Project Delivery Commitment',
  },
];

export default function TrustStrip() {
  return (
    <section className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 -mt-12 md:-mt-16">
      <div className="bg-[#F7F7F9] border border-[#DDD8CE] shadow-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#C9A66B]/30">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.value} className="p-6 md:p-8 flex items-start gap-4">
                <div className="p-2.5 border border-[#C9A66B]/40 text-[#111133] shrink-0">
                  <Icon className="w-5 h-5 text-[#C9A66B]" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-editorial text-2xl md:text-3xl font-semibold text-[#111133] leading-none">
                    {item.value}
                  </p>
                  <p className="font-sans text-xs md:text-sm text-[#252A28]/80 mt-2 leading-snug">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="px-6 py-2.5 bg-[#F0EEE8] border-t border-[#DDD8CE] flex items-center justify-between text-[11px] font-nav text-[#252A28]/70">
          <span>Commitments are subject to approved contractual agreements and applicable policies.</span>
          <Link to="/terms-and-conditions" className="text-[#111133] font-semibold underline hover:text-[#C9A66B]">
            Terms Apply
          </Link>
        </div>
      </div>
    </section>
  );
}
