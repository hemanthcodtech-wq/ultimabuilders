import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import { SERVICES } from '../data/siteData';

export default function ServicesPage() {
  const { slug } = useParams();
  const activeService = slug ? SERVICES.find((s) => s.slug === slug) : null;

  if (activeService) {
    return (
      <>
        <Helmet>
          <title>{activeService.title} | ULTIMA BUILDERS</title>
        </Helmet>
        <PageHero
          label={`SERVICE ${activeService.number}`}
          title={activeService.title}
          description={activeService.shortDesc}
        />
        <section className="py-20 bg-[#F7F7F9]">
          <div className="max-w-5xl mx-auto px-6 space-y-8">
            <img
              src={activeService.image}
              alt={activeService.title}
              className="w-full h-[420px] object-cover border border-[#DDD8CE]"
            />
            <p className="text-base md:text-lg text-[#252A28]/85 leading-relaxed">
              ULTIMA BUILDERS executes {activeService.title.toLowerCase()} through approved material
              specifications, structured quality inspections, and our 10-year structural warranty
              (subject to approved contractual terms).
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/get-quote"
                className="px-7 py-3.5 bg-[#111133] text-[#F7F7F9] font-nav text-xs uppercase tracking-wider hover:bg-[#050522]"
              >
                Request a Construction Quote
              </Link>
              <Link
                to="/services"
                className="px-7 py-3.5 border border-[#111133] text-[#111133] font-nav text-xs uppercase tracking-wider"
              >
                All Services
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Construction Services | ULTIMA BUILDERS</title>
      </Helmet>
      <PageHero
        label="OUR EXPERTISE"
        title="Designed with Vision. Built with Precision."
        description="Explore our construction service categories, subject to service area and company confirmation."
      />
      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <div key={service.slug} className="bg-white border border-[#DDD8CE] overflow-hidden group">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <span className="font-nav text-xs text-[#C9A66B]">{service.number}</span>
                <h2 className="font-editorial text-2xl text-[#111133] mt-1 mb-2">{service.title}</h2>
                <p className="text-sm text-[#252A28]/75 mb-5">{service.shortDesc}</p>
                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-nav font-semibold uppercase tracking-wider text-[#111133] hover:text-[#C9A66B]"
                >
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
