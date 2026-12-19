import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { API_BASE } from '../../lib/api';
import { TableSkeleton } from '../../components/portal/Skeleton';

export default function BuilderAvailableProjects() {
  const { id } = useParams();
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const token = localStorage.getItem('ultima_token');
    const url = id ? `${API_BASE}/builder/available-projects/${id}` : `${API_BASE}/builder/available-projects`;
    fetch(url, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => (id ? setProject(d) : setProjects(Array.isArray(d) ? d : [])))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <TableSkeleton />;

  if (id && project) {
    return (
      <div className="space-y-6 max-w-5xl">
        <Link to="/builder/available-projects" className="text-xs text-[#111133] font-semibold hover:underline">
          ← Back to Available Projects
        </Link>

        <div className="bg-white border border-[#E5E7EB] overflow-hidden">
          <img
            src={project.image_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'}
            alt={project.project_name}
            className="w-full h-64 md:h-80 object-cover"
          />
          <div className="p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E7EB] pb-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#C9A66B]">
                  {project.project_code} • {project.property_type}
                </p>
                <h1 className="font-nav text-2xl font-bold text-[#111133] mt-1">{project.project_name}</h1>
                <p className="text-xs text-[#64748B] mt-1">{project.location}</p>
              </div>
              {project.my_quotation_id ? (
                <Link
                  to={`/builder/quotations/${project.my_quotation_id}`}
                  className="px-5 py-2.5 bg-[#111133] text-[#F7F7F9] text-xs font-semibold uppercase tracking-wider"
                >
                  View Quotation ({project.my_quotation_code})
                </Link>
              ) : (
                <Link
                  to={`/builder/quotations/submit/${project.id}`}
                  className="px-5 py-2.5 bg-[#C9A66B] text-[#050522] text-xs font-semibold uppercase tracking-wider"
                >
                  Submit Quotation
                </Link>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div><span className="text-[#64748B] block">Plot Area</span><strong>{project.plot_area || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Built-Up Area</span><strong>{project.built_up_area || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Floors</span><strong>{project.floors || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Status</span><strong>{project.publication_status}</strong></div>
            </div>

            <div>
              <h3 className="font-nav text-sm font-semibold text-[#111133] mb-2">Project Overview</h3>
              <p className="text-xs text-[#252A28]/80 leading-relaxed">
                {project.description || 'Construction project published by ULTIMA BUILDERS.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filtered = projects.filter(
    (p) =>
      p.project_name?.toLowerCase().includes(search.toLowerCase()) ||
      p.project_code?.toLowerCase().includes(search.toLowerCase()) ||
      p.location?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-nav text-2xl font-bold text-[#111133]">Available Construction Projects</h1>
          <p className="text-xs text-[#64748B] mt-1">
            Explore construction opportunities in your approved operating areas and submit quotations.
          </p>
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search project name, ID, location..."
          className="px-3.5 py-2 border border-[#E5E7EB] bg-white text-xs w-full sm:w-64"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 bg-white border border-[#E5E7EB] text-center text-xs text-[#64748B]">
          No available construction projects found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <div key={p.id} className="bg-white border border-[#E5E7EB] overflow-hidden flex flex-col justify-between">
              <div>
                <img
                  src={p.image_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'}
                  alt={p.project_name}
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 space-y-2">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#C9A66B] font-semibold">{p.project_code}</span>
                    <span className="px-2 py-0.5 bg-[#F7F7F9] border border-[#E5E7EB] text-[#111133]">
                      {p.publication_status}
                    </span>
                  </div>
                  <h2 className="font-nav text-base font-bold text-[#111133]">{p.project_name}</h2>
                  <p className="text-xs text-[#64748B]">{p.location}</p>
                  <p className="text-xs text-[#252A28]/80">
                    {p.property_type} • {p.built_up_area || '-'} • {p.floors || '-'}
                  </p>
                </div>
              </div>
              <div className="p-4 border-t border-[#E5E7EB] flex gap-2">
                <Link
                  to={`/builder/available-projects/${p.id}`}
                  className="flex-1 text-center py-2 border border-[#111133] text-[#111133] text-xs font-semibold"
                >
                  View Details
                </Link>
                {p.my_quotation_id ? (
                  <Link
                    to={`/builder/quotations/${p.my_quotation_id}`}
                    className="flex-1 text-center py-2 bg-[#111133] text-[#F7F7F9] text-xs font-semibold"
                  >
                    Quotation Submitted
                  </Link>
                ) : (
                  <Link
                    to={`/builder/quotations/submit/${p.id}`}
                    className="flex-1 text-center py-2 bg-[#C9A66B] text-[#050522] text-xs font-semibold"
                  >
                    Submit Quotation
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
