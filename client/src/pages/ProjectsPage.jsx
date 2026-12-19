import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import { API_BASE } from '../lib/api';

export default function ProjectsPage() {
  const { slug } = useParams();
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    if (slug) {
      fetch(`${API_BASE}/projects/${slug}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => setProject(d))
        .catch(() => setProject(null))
        .finally(() => setLoading(false));
    } else {
      fetch(`${API_BASE}/projects`)
        .then((r) => r.json())
        .then((d) => setProjects(Array.isArray(d) ? d : []))
        .catch(() => setProjects([]))
        .finally(() => setLoading(false));
    }
  }, [slug]);

  if (slug && project) {
    return (
      <>
        <Helmet>
          <title>{project.project_name} | Our Projects | ULTIMA BUILDERS</title>
        </Helmet>
        <PageHero
          label={`${project.project_code} • ${project.status}`}
          title={project.project_name}
          description={`${project.location} • ${project.property_type || 'Residential'}`}
          image={project.image_url || undefined}
        />
        <section className="py-20 bg-[#F7F7F9]">
          <div className="max-w-5xl mx-auto px-6 space-y-8">
            <img
              src={project.image_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'}
              alt={project.project_name}
              className="w-full max-h-[520px] object-cover border border-[#DDD8CE]"
            />

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 p-6 bg-white border border-[#DDD8CE] text-xs">
              <div><span className="text-[#64748B] block">Property Type</span><strong>{project.property_type || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Built-Up Area</span><strong>{project.built_up_area || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Floors</span><strong>{project.floors || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Duration</span><strong>{project.duration_days ? `${project.duration_days} Days` : '-'}</strong></div>
              <div><span className="text-[#64748B] block">Progress</span><strong>{project.progress_percent ?? 0}% ({project.current_stage || project.status})</strong></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="p-6 bg-white border border-[#DDD8CE] space-y-2">
                <p className="font-nav uppercase tracking-wider text-[#C9A66B] font-semibold">Franchise Partner</p>
                <p className="text-base font-editorial text-[#111133]">
                  {project.franchise_name || 'Company Direct'} {project.franchise_code ? `(${project.franchise_code})` : ''}
                </p>
                {project.franchise_business && <p className="text-[#64748B]">{project.franchise_business}</p>}
                {project.franchise_mobile && <p className="text-[#252A28]">Contact: {project.franchise_mobile}</p>}
              </div>

              <div className="p-6 bg-white border border-[#DDD8CE] space-y-2">
                <p className="font-nav uppercase tracking-wider text-[#C9A66B] font-semibold">Assigned Builder</p>
                <p className="text-base font-editorial text-[#111133]">
                  {project.builder_company || 'Allocation In Progress'} {project.builder_code ? `(${project.builder_code})` : ''}
                </p>
                {project.builder_name && <p className="text-[#64748B]">Lead: {project.builder_name}</p>}
                {project.builder_area && (
                  <p className="text-[#252A28]">
                    Area: {project.builder_area} {project.builder_experience ? `• ${project.builder_experience} yrs exp` : ''}
                  </p>
                )}
              </div>
            </div>

            {Array.isArray(project.proof_urls) && project.proof_urls.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-editorial text-2xl text-[#111133]">Site Progress &amp; Uploaded Proofs</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {project.proof_urls.map((url, idx) =>
                    url.toLowerCase().endsWith('.pdf') ? (
                      <a
                        key={idx}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 bg-white border border-[#C9A66B] text-xs font-semibold text-[#111133] underline flex items-center justify-center"
                      >
                        View Site Document {idx + 1} (PDF)
                      </a>
                    ) : (
                      <a key={idx} href={url} target="_blank" rel="noopener noreferrer" className="block border border-[#DDD8CE] overflow-hidden bg-white">
                        <img src={url} alt={`Site proof ${idx + 1}`} className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
                      </a>
                    )
                  )}
                </div>
              </div>
            )}

            {project.description && (
              <p className="text-base text-[#252A28]/85 leading-relaxed">{project.description}</p>
            )}

            <div className="flex flex-wrap gap-4">
              <Link to="/get-quote" className="px-7 py-3.5 bg-[#111133] text-[#F7F7F9] font-nav text-xs uppercase tracking-wider">
                Start Similar Construction
              </Link>
              <Link to="/projects" className="px-7 py-3.5 border border-[#111133] text-[#111133] font-nav text-xs uppercase tracking-wider">
                Back to Projects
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
        <title>Our Projects | ULTIMA BUILDERS</title>
      </Helmet>

      <PageHero
        label="OUR WORK"
        title="From Vision to Reality."
        description="Explore active and completed ULTIMA BUILDERS construction projects."
      />

      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
              {[0, 1, 2].map((i) => (
                <div key={i} className="bg-white border border-[#DDD8CE] overflow-hidden">
                  <div className="aspect-[4/3] bg-[#E8E0D2]/60" />
                  <div className="p-5 space-y-3">
                    <div className="h-3 w-28 bg-[#E8E0D2]" />
                    <div className="h-6 w-3/4 bg-[#E8E0D2]" />
                    <div className="h-3 w-1/2 bg-[#E8E0D2]" />
                  </div>
                </div>
              ))}
            </div>
          ) : projects.length === 0 ? (
            <div className="max-w-xl mx-auto text-center p-10 bg-white border border-[#DDD8CE] space-y-4">
              <p className="text-sm text-[#252A28]/80">No published projects found at the moment.</p>
              <Link to="/get-quote" className="inline-block px-6 py-3 bg-[#111133] text-[#F7F7F9] font-nav text-xs uppercase tracking-wider">
                Start Your Construction
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p) => (
                <div key={p.id} className="bg-white border border-[#DDD8CE] overflow-hidden group flex flex-col justify-between">
                  <div>
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img
                        src={p.image_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'}
                        alt={p.project_name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#050522]/85 text-[#C9A66B] font-nav text-[10px] uppercase tracking-wider">
                        {p.status}
                      </span>
                    </div>
                    <div className="p-5 space-y-2">
                      <p className="font-nav text-[11px] uppercase tracking-wider text-[#C9A66B]">
                        {p.project_code} • {p.property_type || 'Residential'}
                      </p>
                      <h2 className="font-editorial text-2xl text-[#111133]">{p.project_name}</h2>
                      <p className="text-xs text-[#252A28]/70">
                        {p.location} {p.built_up_area ? `• ${p.built_up_area}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2 border-t border-[#DDD8CE]/60">
                    <Link
                      to={`/projects/${p.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-nav font-semibold uppercase tracking-wider text-[#111133] hover:text-[#C9A66B]"
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
