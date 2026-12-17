import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/PageHero';
import { PACKAGES } from '../data/siteData';

const SPEC_KEYS = Object.keys(PACKAGES[0].specs);

export default function PackagesPage() {
  return (
    <>
      <Helmet>
        <title>Construction Packages | ULTIMA BUILDERS</title>
      </Helmet>

      <PageHero
        label="BUILD WITHIN YOUR BUDGET"
        title="Flexible Construction. Exceptional Possibilities."
        description="Compare our proposed construction packages. Approved per-square-foot pricing is provided upon custom quotation."
      />

      <section className="py-20 bg-[#FAF8F2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`p-7 border flex flex-col justify-between ${
                  pkg.popular
                    ? 'bg-[#09251B] text-[#FAF8F2] border-[#C5A46D]'
                    : 'bg-white text-[#12372A] border-[#DDD8CE]'
                }`}
              >
                <div>
                  <p className="font-nav text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                    {pkg.popular ? 'Most Popular' : 'Package'}
                  </p>
                  <h2 className="font-editorial text-3xl mt-1">{pkg.name}</h2>
                  <p className={`text-sm mt-2 ${pkg.popular ? 'text-[#E8E0D2]/80' : 'text-[#252A28]/75'}`}>
                    {pkg.subtitle}
                  </p>
                  <div className="my-6 py-4 border-y border-[#C5A46D]/30">
                    <p className="font-nav text-xs uppercase tracking-wider text-[#C5A46D]">Pricing</p>
                    <p className="font-editorial text-2xl mt-1">{pkg.rateDisplay}</p>
                  </div>
                </div>
                <Link
                  to="/get-quote"
                  className={`block text-center py-3 font-nav text-xs uppercase tracking-wider font-semibold ${
                    pkg.popular
                      ? 'bg-[#C5A46D] text-[#09251B] hover:bg-[#b5935c]'
                      : 'bg-[#12372A] text-[#FAF8F2] hover:bg-[#09251B]'
                  }`}
                >
                  Request Detailed Quotation
                </Link>
              </div>
            ))}
          </div>

          {/* Interactive Comparison Table */}
          <div className="overflow-x-auto border border-[#DDD8CE] bg-white">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-[#12372A] text-[#FAF8F2] font-nav text-xs uppercase tracking-wider">
                  <th className="p-4 border-b border-[#C5A46D]/30">Specification</th>
                  {PACKAGES.map((pkg) => (
                    <th key={pkg.id} className="p-4 border-b border-[#C5A46D]/30">
                      {pkg.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-sm">
                {SPEC_KEYS.map((key) => (
                  <tr key={key} className="border-b border-[#DDD8CE] hover:bg-[#FAF8F2]">
                    <td className="p-4 font-semibold text-[#12372A]">{key}</td>
                    {PACKAGES.map((pkg) => (
                      <td key={pkg.id} className="p-4 text-[#252A28]/80">
                        {pkg.specs[key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
