import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Info } from 'lucide-react';
import PageHero from '../components/PageHero';
import { PACKAGES } from '../data/siteData';

export default function CostCalculatorPage() {
  const [location, setLocation] = useState('');
  const [plotArea, setPlotArea] = useState('');
  const [builtUpArea, setBuiltUpArea] = useState('2000');
  const [floors, setFloors] = useState('G + 1');
  const [selectedPkg, setSelectedPkg] = useState(PACKAGES[1].id);
  const [propertyType, setPropertyType] = useState('Independent House');

  const pkg = PACKAGES.find((p) => p.id === selectedPkg) || PACKAGES[0];
  const areaNum = Number(builtUpArea) || 0;
  const hasApprovedRate = typeof pkg.ratePerSqFt === 'number' && pkg.ratePerSqFt > 0;
  const estimatedCost = hasApprovedRate ? areaNum * pkg.ratePerSqFt : null;

  return (
    <>
      <Helmet>
        <title>Construction Cost Calculator | ULTIMA BUILDERS</title>
      </Helmet>

      <PageHero
        label="ESTIMATION TOOL"
        title="Plan Your Dream Home with Confidence."
        description="Configure your project parameters below. Approved per-square-foot rates are applied once configured by ULTIMA BUILDERS."
      />

      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-white border border-[#DDD8CE] p-6 md:p-8 space-y-5 font-ui">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-2">
                  Construction Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City / District"
                  className="w-full px-4 py-3 border border-[#DDD8CE] bg-[#F7F7F9] text-sm focus:outline-none focus:border-[#C9A66B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-2">
                  Property Type
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full px-4 py-3 border border-[#DDD8CE] bg-[#F7F7F9] text-sm focus:outline-none focus:border-[#C9A66B]"
                >
                  <option>Independent House</option>
                  <option>Luxury Villa</option>
                  <option>Duplex House</option>
                  <option>Commercial Building</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-2">
                  Plot Area (Sq. Ft.)
                </label>
                <input
                  type="number"
                  value={plotArea}
                  onChange={(e) => setPlotArea(e.target.value)}
                  placeholder="e.g. 2400"
                  className="w-full px-4 py-3 border border-[#DDD8CE] bg-[#F7F7F9] text-sm focus:outline-none focus:border-[#C9A66B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-2">
                  Total Built-Up Area (Sq. Ft.)
                </label>
                <input
                  type="number"
                  value={builtUpArea}
                  onChange={(e) => setBuiltUpArea(e.target.value)}
                  placeholder="e.g. 2000"
                  className="w-full px-4 py-3 border border-[#DDD8CE] bg-[#F7F7F9] text-sm focus:outline-none focus:border-[#C9A66B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-2">
                  Number of Floors
                </label>
                <select
                  value={floors}
                  onChange={(e) => setFloors(e.target.value)}
                  className="w-full px-4 py-3 border border-[#DDD8CE] bg-[#F7F7F9] text-sm focus:outline-none focus:border-[#C9A66B]"
                >
                  <option>Ground Floor</option>
                  <option>G + 1</option>
                  <option>G + 2</option>
                  <option>G + 3</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-2">
                  Construction Package
                </label>
                <select
                  value={selectedPkg}
                  onChange={(e) => setSelectedPkg(e.target.value)}
                  className="w-full px-4 py-3 border border-[#DDD8CE] bg-[#F7F7F9] text-sm focus:outline-none focus:border-[#C9A66B]"
                >
                  {PACKAGES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#050522] text-[#F7F7F9] p-6 md:p-8 border border-[#C9A66B]/40 flex flex-col justify-between">
            <div className="space-y-4">
              <p className="font-nav text-xs uppercase tracking-[0.2em] text-[#C9A66B]">
                Indicative Summary
              </p>
              <div className="space-y-3 text-sm border-b border-white/15 pb-5">
                <div className="flex justify-between">
                  <span className="text-[#E8E0D2]/75">Built-Up Area</span>
                  <span className="font-semibold">{areaNum.toLocaleString('en-IN')} Sq. Ft.</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#E8E0D2]/75">Selected Package</span>
                  <span className="font-semibold">{pkg.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#E8E0D2]/75">Approved Rate / Sq. Ft.</span>
                  <span className="font-semibold text-[#C9A66B]">
                    {hasApprovedRate ? `₹${pkg.ratePerSqFt.toLocaleString('en-IN')}` : 'Pending Approved Rate'}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs uppercase tracking-wider text-[#E8E0D2]/70">
                  Estimated Construction Cost
                </p>
                <p className="font-editorial text-4xl text-[#C9A66B] mt-1">
                  {estimatedCost !== null
                    ? `₹${estimatedCost.toLocaleString('en-IN')}`
                    : 'Request Custom Quote'}
                </p>
              </div>

              <div className="flex items-start gap-2.5 p-3.5 bg-white/5 border border-white/10 text-xs text-[#E8E0D2]/80 leading-relaxed">
                <Info className="w-4 h-4 text-[#C9A66B] shrink-0 mt-0.5" />
                <span>
                  Estimates are indicative and subject to site conditions, final specifications,
                  applicable taxes, and approved quotations.
                </span>
              </div>
            </div>

            <Link
              to="/get-quote"
              className="mt-6 block text-center py-3.5 bg-[#C9A66B] text-[#050522] font-nav text-xs font-semibold uppercase tracking-wider hover:bg-[#b5935c]"
            >
              Request Detailed Quotation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
