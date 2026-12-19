import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';

const CORE_VALUES = [
  'Quality',
  'Trust',
  'Integrity',
  'Timely Delivery',
  'Professionalism',
  'Innovation',
  'Customer Satisfaction',
  'Partnership and Growth',
];

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us | ULTIMA BUILDERS</title>
        <meta name="description" content="Learn about ULTIMA BUILDERS — 25 years of construction industry experience, vision, mission, and core values." />
      </Helmet>

      <PageHero
        label="ABOUT ULTIMA BUILDERS"
        title="Building More Than Homes. Building Lasting Trust."
        description="25 years of industry experience in structured construction, quality management, franchise opportunities, and builder partnerships."
      />

      <section className="py-20 md:py-28 bg-[#F7F7F9]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeader label="OUR STORY" title="25 Years of Industry Experience" />
            <p className="text-base text-[#252A28]/85 leading-relaxed">
              ULTIMA BUILDERS brings together industry experience, modern construction practices and a
              commitment to quality to help customers turn their construction dreams into reality.
            </p>
            <p className="text-base text-[#252A28]/80 leading-relaxed">
              Through our construction, franchise and builder partnership network, we connect
              customers, franchise partners, and qualified builders under a structured quality
              management framework.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="border border-[#C9A66B]/40 p-3 bg-white">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="ULTIMA BUILDERS architectural residence"
                className="w-full h-[380px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F0EEE8] border-y border-[#DDD8CE]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-[#F7F7F9] border border-[#DDD8CE]">
            <p className="font-nav text-xs uppercase tracking-[0.2em] text-[#C9A66B] mb-3">Proposed Vision</p>
            <h3 className="font-editorial text-3xl text-[#111133] mb-3">Our Vision</h3>
            <p className="text-[#252A28]/80 leading-relaxed">
              To become a trusted construction brand recognized for quality, innovation, professional
              excellence and customer satisfaction.
            </p>
          </div>
          <div className="p-8 bg-[#F7F7F9] border border-[#DDD8CE]">
            <p className="font-nav text-xs uppercase tracking-[0.2em] text-[#C9A66B] mb-3">Proposed Mission</p>
            <h3 className="font-editorial text-3xl text-[#111133] mb-3">Our Mission</h3>
            <p className="text-[#252A28]/80 leading-relaxed">
              To deliver quality construction through modern designs, professional coordination,
              approved construction standards and strong customer and business partnerships.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader label="CORE VALUES" title="Principles That Guide Every Project" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
            {CORE_VALUES.map((val, i) => (
              <div key={val} className="p-6 border border-[#DDD8CE] bg-white">
                <span className="font-nav text-xs text-[#C9A66B]">0{i + 1}</span>
                <h4 className="font-editorial text-2xl text-[#111133] mt-2">{val}</h4>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link
              to="/get-quote"
              className="inline-block px-7 py-3.5 bg-[#111133] text-[#F7F7F9] font-nav text-xs uppercase tracking-wider hover:bg-[#050522]"
            >
              Start Your Construction
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
