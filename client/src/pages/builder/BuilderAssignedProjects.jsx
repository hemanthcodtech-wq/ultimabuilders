import { useEffect, useState } from 'react';
import DataTable from '../../components/portal/DataTable';
import { TableSkeleton } from '../../components/portal/Skeleton';
import { API_BASE } from '../../lib/api';

const STAGES = [
  'Planning and Design',
  'Site Preparation',
  'Foundation',
  'Structural Framework',
  'Brickwork',
  'Roofing',
  'Electrical and Plumbing',
  'Flooring',
  'Painting',
  'Final Inspection',
  'Project Handover',
];

export default function BuilderAssignedProjects() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('Foundation');
  const [status, setStatus] = useState('In Progress');
  const [files, setFiles] = useState([]);
  const [saving, setSaving] = useState(false);

  const fetchRows = () => {
    setLoading(true);
    const token = localStorage.getItem('ultima_token');
    fetch(`${API_BASE}/builder/assigned-projects`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setRows(Array.isArray(d) ? d : []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRows();
  }, []);

  const openModal = (row) => {
    setSelected(row);
    setProgress(row.progress_percent ?? 0);
    setStage(row.current_stage || 'Foundation');
    setStatus(row.status === 'Assigned' ? 'In Progress' : row.status || 'In Progress');
    setFiles([]);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      const token = localStorage.getItem('ultima_token');
      const fd = new FormData();
      fd.append('progress_percent', String(progress));
      fd.append('current_stage', stage);
      fd.append('status', status);
      Array.from(files).forEach((f) => fd.append('proofs', f));

      const res = await fetch(`${API_BASE}/builder/assigned-projects/${selected.id}/progress`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      if (res.ok) {
        setSelected(null);
        fetchRows();
      }
    } finally {
      setSaving(false);
    }
  };

  const columns = [
    { header: 'Project ID', accessor: 'project_code' },
    { header: 'Project Name', accessor: 'project_name' },
    { header: 'Location', accessor: 'location' },
    { header: 'Stage', accessor: 'current_stage' },
    { header: 'Progress', accessor: 'progress_percent', render: (r) => `${r.progress_percent ?? 0}%` },
    { header: 'Status', accessor: 'status' },
    {
      header: 'Actions',
      accessor: 'id',
      render: (r) => (
        <button
          type="button"
          onClick={() => openModal(r)}
          className="px-2.5 py-1 bg-[#111133] text-[#F7F7F9] text-[11px] font-semibold"
        >
          Update Progress / Proofs
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-nav text-2xl font-bold text-[#111133]">My Assigned Projects</h1>
        <p className="text-xs text-[#64748B] mt-1">
          View your company-allocated construction projects, update progress, and upload site proofs.
        </p>
      </div>

      {loading ? (
        <TableSkeleton />
      ) : (
        <DataTable title="Assigned Projects" columns={columns} data={rows} emptyMessage="No projects assigned yet." />
      )}

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="bg-white border border-[#C9A66B] max-w-lg w-full p-6 space-y-4 shadow-xl text-xs">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#C9A66B]">{selected.project_code}</p>
                <h3 className="font-nav text-base font-bold text-[#111133]">{selected.project_name}</h3>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="px-2.5 py-1 border border-[#E5E7EB]">
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold uppercase mb-1">Current Stage</label>
                <select value={stage} onChange={(e) => setStage(e.target.value)} className="w-full px-3 py-2 border border-[#E5E7EB] bg-[#F7F7F9]">
                  {STAGES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block font-semibold uppercase mb-1">Progress (%)</label>
                <input type="number" min="0" max="100" value={progress} onChange={(e) => setProgress(e.target.value)} className="w-full px-3 py-2 border border-[#E5E7EB] bg-[#F7F7F9]" />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold uppercase mb-1">Project Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full px-3 py-2 border border-[#E5E7EB] bg-[#F7F7F9]">
                  <option>In Progress</option>
                  <option>On Hold</option>
                  <option>Completed</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold uppercase mb-1">Upload Site Proofs (Images / PDF, max 5)</label>
                <input type="file" multiple accept="image/*,.pdf" onChange={(e) => setFiles(e.target.files || [])} className="w-full px-3 py-2 border border-[#E5E7EB] bg-[#F7F7F9]" />
              </div>
            </div>

            {Array.isArray(selected.proof_urls) && selected.proof_urls.length > 0 && (
              <div>
                <p className="font-semibold uppercase text-[#64748B] mb-1.5">Uploaded Proofs</p>
                <div className="flex flex-wrap gap-2">
                  {selected.proof_urls.map((url, idx) => (
                    <a key={idx} href={url} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 bg-[#F7F7F9] border border-[#C9A66B] underline text-[#111133]">
                      Proof {idx + 1}
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-3 border-t border-[#E5E7EB]">
              <button type="button" onClick={() => setSelected(null)} className="px-4 py-2 border border-[#E5E7EB]">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="px-5 py-2 bg-[#C9A66B] text-[#050522] font-semibold disabled:opacity-50">
                {saving ? 'Saving...' : 'Save Update'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
