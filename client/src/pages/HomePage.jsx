import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ShieldCheck, Clock, IndianRupee, CheckCircle2, Building2 } from 'lucide-react';
import HomeHero from '../components/HomeHero';
import TrustStrip from '../components/TrustStrip';
import SectionHeader from '../components/SectionHeader';
import { SERVICES, ELEVATIONS, PROCESS_STEPS } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.from('.gsap-process-card', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.gsap-process-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.to('.gsap-parallax-img', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: '.gsap-parallax-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      <Helmet>
        <title>ULTIMA BUILDERS — Building Dreams. Delivering Promises.</title>
        <meta
          name="description"
          content="ULTIMA BUILDERS — 25 Years of Experience. Quality. Trust. Timely Delivery. Residential construction, modern elevation designs, franchise opportunities, and builder partnerships."
        />
      </Helmet>

      <HomeHero />
      <TrustStrip />

      {/* 1. ABOUT ULTIMA BUILDERS */}
      <section className="py-24 md:py-32 bg-[#F7F7F9] blueprint-grid">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 border border-[#C9A66B]/40 p-3 bg-[#F7F7F9]">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Modern contemporary residence built with natural materials"
                className="w-full h-[420px] md:h-[520px] object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-8 -right-6 w-56 h-44 border border-[#C9A66B] p-2 bg-[#F7F7F9] shadow-lg z-20">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80"
                alt="Architectural planning and construction coordination"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-6 lg:mt-0 lg:absolute lg:-top-10 lg:-left-6 font-editorial text-7xl md:text-8xl font-semibold text-[#C9A66B]/25 select-none">
              25 Years
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-8 space-y-6">
            <SectionHeader
              label="WELCOME TO ULTIMA BUILDERS"
              title="Building More Than Homes."
              italicTitle="Building Lasting Trust."
            />
            <p className="text-base md:text-lg text-[#252A28]/85 leading-relaxed">
              ULTIMA BUILDERS brings together industry experience, modern construction practices and a
              commitment to quality to help customers turn their construction dreams into reality.
            </p>
            <p className="text-base text-[#252A28]/80 leading-relaxed">
              With 25 years of industry experience, our approach focuses on structural durability,
              modern elevation designs, professional coordination and timely project delivery. Through
              our construction, franchise and builder partnership network, we aim to create meaningful
              opportunities while maintaining consistent construction standards.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#111133] text-[#F7F7F9] font-nav text-xs uppercase tracking-wider hover:bg-[#050522] transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4 text-[#C9A66B]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US (Dark Emerald Cinematic Section) */}
      <section className="py-24 md:py-32 bg-[#050522] text-[#F7F7F9] blueprint-grid-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <SectionHeader
              label="THE ULTIMA ADVANTAGE"
              title="Experience the Difference"
              italicTitle="in Every Detail."
              dark
            />
            <Link
              to="/why-choose-us"
              className="inline-flex items-center gap-2 text-xs font-nav uppercase tracking-wider text-[#C9A66B] hover:underline"
            >
              <span>Explore All Commitments</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 3 Prominent Commitments */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="p-8 border border-[#C9A66B]/40 bg-[#111133]/60">
              <ShieldCheck className="w-7 h-7 text-[#C9A66B] mb-5" strokeWidth={1.5} />
              <h3 className="font-editorial text-3xl text-[#F7F7F9] mb-3">10-Year Structural Warranty</h3>
              <p className="text-sm text-[#E8E0D2]/80 leading-relaxed mb-4">
                Long-term structural assurance in accordance with the company&apos;s approved warranty terms.
              </p>
              <Link to="/warranty-policy" className="text-xs font-nav uppercase tracking-wider text-[#C9A66B] hover:underline">
                View Warranty Terms →
              </Link>
            </div>

            <div className="p-8 border border-[#C9A66B]/40 bg-[#111133]/60">
              <IndianRupee className="w-7 h-7 text-[#C9A66B] mb-5" strokeWidth={1.5} />
              <h3 className="font-editorial text-3xl text-[#F7F7F9] mb-3">₹20,000 Monthly Rent Compensation</h3>
              <p className="text-sm text-[#E8E0D2]/80 leading-relaxed mb-4">
                Eligible customers may receive ₹20,000 monthly rent compensation in the event of qualifying
                construction delays, subject to approved contractual conditions.
              </p>
              <Link to="/delay-compensation-policy" className="text-xs font-nav uppercase tracking-wider text-[#C9A66B] hover:underline">
                View Compensation Policy →
              </Link>
            </div>

            <div className="p-8 border border-[#C9A66B]/40 bg-[#111133]/60">
              <Clock className="w-7 h-7 text-[#C9A66B] mb-5" strokeWidth={1.5} />
              <h3 className="font-editorial text-3xl text-[#F7F7F9] mb-3">Guaranteed On-Time Delivery</h3>
              <p className="text-sm text-[#E8E0D2]/80 leading-relaxed mb-4">
                A structured commitment to completing projects within agreed contractual timelines.
              </p>
              <Link to="/terms-and-conditions" className="text-xs font-nav uppercase tracking-wider text-[#C9A66B] hover:underline">
                Terms Apply →
              </Link>
            </div>
          </div>

          {/* Supporting Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: '25 Years of Industry Experience', desc: 'Extensive construction industry knowledge and professional expertise.' },
              { title: 'Latest & Modern Elevation Designs', desc: 'Contemporary architectural designs suited to different customer preferences.' },
              { title: 'Flexible Construction Cost Options', desc: 'Construction options designed around customer requirements and budgets.' },
              { title: 'High-Quality Construction & Durability', desc: 'Focus on approved materials, prescribed specifications and quality inspections.' },
              { title: 'Friendly Staff & Professional Support', desc: 'Professional communication and coordination throughout the construction journey.' },
              { title: 'Quick Response & Customer Service', desc: 'A customer-focused approach to enquiries and project-related assistance.' },
            ].map((item) => (
              <div key={item.title} className="p-6 border border-white/10 hover:border-[#C9A66B]/40 transition-colors">
                <h4 className="font-editorial text-xl text-[#F7F7F9] mb-2">{item.title}</h4>
                <p className="text-sm text-[#E8E0D2]/75 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CONSTRUCTION SERVICES */}
      <section className="py-24 md:py-32 bg-[#F7F7F9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <SectionHeader
              label="OUR EXPERTISE"
              title="Designed with Vision."
              italicTitle="Built with Precision."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-nav uppercase tracking-wider text-[#111133] font-semibold hover:text-[#C9A66B]"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.slice(0, 6).map((service, idx) => (
              <div
                key={service.slug}
                className={`group relative overflow-hidden border border-[#DDD8CE] bg-white ${
                  idx === 0 || idx === 2 ? 'lg:row-span-1' : ''
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <span className="font-nav text-xs tracking-[0.2em] text-[#C9A66B]">{service.number}</span>
                  <h3 className="font-editorial text-2xl text-[#111133] mt-1 mb-2">{service.title}</h3>
                  <p className="text-sm text-[#252A28]/75 leading-relaxed mb-5">{service.shortDesc}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-[#DDD8CE]">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-nav font-semibold uppercase tracking-wider text-[#111133] hover:text-[#C9A66B]"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to="/get-quote"
                      className="text-xs font-nav uppercase tracking-wider text-[#C9A66B] hover:underline"
                    >
                      Get a Quote
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ELEVATION DESIGN SHOWCASE PREVIEW */}
      <section className="py-24 bg-[#F0EEE8] border-y border-[#DDD8CE]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <SectionHeader
              label="ARCHITECTURE THAT INSPIRES"
              title="Beautiful Homes."
              italicTitle="Distinctive Identities."
              description="Explore our curated elevation concepts. Note: Concept renders are illustrative architectural designs."
            />
            <Link
              to="/elevations"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#111133] text-[#F7F7F9] font-nav text-xs uppercase tracking-wider hover:bg-[#050522]"
            >
              <span>Explore Elevation Catalogue</span>
              <ArrowRight className="w-4 h-4 text-[#C9A66B]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ELEVATIONS.slice(0, 3).map((item) => (
              <Link
                key={item.slug}
                to={`/elevations/${item.slug}`}
                className="group bg-[#F7F7F9] border border-[#DDD8CE] overflow-hidden"
              >
                <div className="aspect-[4/5] overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#050522]/85 text-[#C9A66B] font-nav text-[10px] uppercase tracking-wider">
                    Concept Design
                  </span>
                </div>
                <div className="p-5">
                  <p className="font-nav text-[11px] uppercase tracking-wider text-[#C9A66B]">{item.category}</p>
                  <h3 className="font-editorial text-2xl text-[#111133] mt-1">{item.title}</h3>
                  <p className="text-xs text-[#252A28]/70 mt-1">
                    {item.floors} • {item.plotDimensions}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR CONSTRUCTION PROCESS */}
      <section className="py-24 md:py-32 bg-[#F7F7F9]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            label="FROM CONCEPT TO COMPLETION"
            title="Your Dream."
            italicTitle="Our Step-by-Step Journey."
            align="center"
          />

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 gsap-process-grid">
            {PROCESS_STEPS.map((s) => (
              <div key={s.step} className="p-6 border border-[#DDD8CE] bg-white relative gsap-process-card">
                <span className="font-editorial text-4xl text-[#C9A66B]/60 block mb-3">{s.step}</span>
                <h3 className="font-editorial text-xl text-[#111133] mb-2">{s.title}</h3>
                <p className="text-sm text-[#252A28]/75 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FULL-WIDTH BRAND STATEMENT */}
      <section className="relative py-28 md:py-36 bg-[#050522] text-[#F7F7F9] overflow-hidden gsap-parallax-section">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury architectural residence"
          className="absolute inset-0 w-full h-[120%] -top-[10%] object-cover opacity-25 gsap-parallax-img"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="section-heading font-editorial font-medium text-[#F7F7F9] mb-6">
            A Home Is More Than Four Walls.
            <span className="block italic text-[#C9A66B]">It&apos;s Where Your Future Begins.</span>
          </h2>
          <p className="text-base md:text-lg text-[#E8E0D2]/90 max-w-2xl mx-auto leading-relaxed mb-8">
            Every detail matters. From the foundation to the finishing touches, our commitment is to
            quality, durability and customer satisfaction.
          </p>
          <Link
            to="/get-quote"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#C9A66B] text-[#050522] font-nav text-xs uppercase tracking-wider font-semibold hover:bg-[#b5935c] transition-colors"
          >
            <span>Let&apos;s Build Your Dream Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 7. FRANCHISE OPPORTUNITY HOMEPAGE SECTION */}
      <section className="py-24 md:py-32 bg-[#F7F7F9]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeader
              label="BUSINESS OPPORTUNITIES"
              title="Build Your Business."
              italicTitle="Grow with ULTIMA."
              description="Become an ULTIMA BUILDERS franchise partner and explore business opportunities within an allotted territory."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                '₹2,00,000 franchise fee',
                'Minimum 1,000 sq. ft. office space',
                '5% commission on territory-generated business',
                '7% commission on independently generated business',
                'Company-led promotions and marketing',
                'Builder allocation support',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-[#252A28]">
                  <CheckCircle2 className="w-4 h-4 text-[#C9A66B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 pt-3">
              <Link
                to="/franchise"
                className="px-6 py-3.5 bg-[#111133] text-[#F7F7F9] font-nav text-xs uppercase tracking-wider hover:bg-[#050522]"
              >
                Explore Franchise Opportunity
              </Link>
              <Link
                to="/franchise/apply"
                className="px-6 py-3.5 border border-[#111133] text-[#111133] font-nav text-xs uppercase tracking-wider hover:bg-[#111133] hover:text-[#F7F7F9] transition-colors"
              >
                Apply for Franchise
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="border border-[#C9A66B]/40 p-3 bg-white">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                alt="Franchise business partnership office"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. BUILDER PARTNERSHIP HOMEPAGE SECTION */}
      <section className="py-24 md:py-32 bg-[#F0EEE8] border-t border-[#DDD8CE]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="border border-[#C9A66B]/40 p-3 bg-[#F7F7F9]">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
                alt="Engineers and builders on construction site"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <SectionHeader
              label="PARTNER WITH ULTIMA"
              title="Your Expertise."
              italicTitle="Greater Opportunities."
              description="Join the ULTIMA BUILDERS builder network and explore construction project opportunities within your operating area."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                'Area-based construction opportunities',
                'Project quotation participation',
                'Company-prescribed construction standards',
                'Quality control inspections',
                'Approved construction materials',
                '₹1,00,000 refundable security deposit (Terms Apply)',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-[#252A28]">
                  <Building2 className="w-4 h-4 text-[#C9A66B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 pt-3">
              <Link
                to="/builder/register"
                className="px-6 py-3.5 bg-[#C9A66B] text-[#050522] font-nav text-xs font-semibold uppercase tracking-wider hover:bg-[#b5935c]"
              >
                Join Our Builder Network
              </Link>
              <Link
                to="/builder-partnership"
                className="px-6 py-3.5 border border-[#111133] text-[#111133] font-nav text-xs uppercase tracking-wider hover:bg-[#111133] hover:text-[#F7F7F9] transition-colors"
              >
                Explore Builder Partnership
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
