import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { X, Maximize2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import { API_BASE } from '../lib/api';

const CATEGORIES = [
  'All',
  'Modern Elevations',
  'Villa Elevations',
  'Duplex Elevations',
  'Luxury Elevations',
  'Minimalist Elevations',
  'Traditional Elevations',
];

export default function ElevationsPage() {
  const { slug } = useParams();
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const [dbElevations, setDbElevations] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/elevations`)
      .then((r) => r.json())
      .then((rows) => {
        if (Array.isArray(rows)) {
          setDbElevations(
            rows.map((e) => ({
              slug: e.slug,
              title: e.title,
              category: e.category,
              style: e.style,
              floors: e.floors,
              plotDimensions: e.plot_dimensions,
              image: e.image_url,
              isConcept: e.is_concept,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const allElevations = dbElevations;
  const activeElevation = slug ? allElevations.find((e) => e.slug === slug) : null;

  if (activeElevation) {
    return (
      <>
        <Helmet>
          <title>{activeElevation.title} | Elevation Designs | ULTIMA BUILDERS</title>
        </Helmet>
        <PageHero
          label={`${activeElevation.category} • CONCEPT RENDER`}
          title={activeElevation.title}
          description={`${activeElevation.style} • ${activeElevation.floors} • ${activeElevation.plotDimensions}`}
        />
        <section className="py-20 bg-[#F7F7F9]">
          <div className="max-w-5xl mx-auto px-6 space-y-8">
            <img
              src={activeElevation.image}
              alt={activeElevation.title}
              className="w-full max-h-[560px] object-cover border border-[#DDD8CE]"
            />
            <p className="text-sm text-[#252A28]/75">
              Note: This is an illustrative concept architectural render, not a completed ULTIMA BUILDERS project.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/get-quote"
                className="px-7 py-3.5 bg-[#111133] text-[#F7F7F9] font-nav text-xs uppercase tracking-wider"
              >
                Enquire About This Design
              </Link>
              <Link
                to="/elevations"
                className="px-7 py-3.5 border border-[#111133] text-[#111133] font-nav text-xs uppercase tracking-wider"
              >
                Back to Catalogue
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const filtered = filter === 'All' ? allElevations : allElevations.filter((e) => e.category === filter);

  return (
    <>
      <Helmet>
        <title>Elevation Designs | ULTIMA BUILDERS</title>
      </Helmet>

      <PageHero
        label="ARCHITECTURE THAT INSPIRES"
        title="Beautiful Homes. Distinctive Identities."
        description="Browse our illustrative architectural elevation concepts across modern, contemporary, luxury, and traditional styles."
      />

      <section className="py-16 bg-[#F7F7F9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 font-nav text-xs uppercase tracking-wider border transition-colors ${
                  filter === cat
                    ? 'bg-[#111133] text-[#F7F7F9] border-[#111133]'
                    : 'bg-white text-[#252A28] border-[#DDD8CE] hover:border-[#C9A66B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <div key={item.slug} className="bg-white border border-[#DDD8CE] overflow-hidden group">
                <div className="aspect-[4/5] overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#050522]/85 text-[#C9A66B] font-nav text-[10px] uppercase tracking-wider">
                    Concept Render
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightbox(item)}
                    aria-label={`Zoom ${item.title}`}
                    className="absolute bottom-3 right-3 p-2 bg-[#050522]/80 text-[#F7F7F9] hover:text-[#C9A66B]"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-5 space-y-2">
                  <p className="font-nav text-[11px] uppercase tracking-wider text-[#C9A66B]">{item.category}</p>
                  <h2 className="font-editorial text-2xl text-[#111133]">{item.title}</h2>
                  <p className="text-xs text-[#252A28]/70">
                    {item.style} • {item.floors} • {item.plotDimensions}
                  </p>
                  <div className="pt-3 flex items-center justify-between border-t border-[#DDD8CE]">
                    <Link
                      to={`/elevations/${item.slug}`}
                      className="text-xs font-nav font-semibold uppercase tracking-wider text-[#111133] hover:text-[#C9A66B]"
                    >
                      View Design
                    </Link>
                    <Link
                      to="/get-quote"
                      className="text-xs font-nav uppercase tracking-wider text-[#C9A66B] hover:underline"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="fixed inset-0 z-50 bg-[#050522]/95 flex items-center justify-center p-6">
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
            className="absolute top-6 right-6 p-2 text-[#F7F7F9] hover:text-[#C9A66B]"
          >
            <X className="w-7 h-7" />
          </button>
          <div className="max-w-4xl w-full">
            <img src={lightbox.image} alt={lightbox.title} className="w-full max-h-[80vh] object-contain" />
            <p className="text-center font-editorial text-2xl text-[#F7F7F9] mt-4">{lightbox.title}</p>
          </div>
        </div>
      )}
    </>
  );
}
