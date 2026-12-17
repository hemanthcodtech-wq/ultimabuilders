import { useEffect, useState } from 'react';
import DataTable from '../../components/portal/DataTable';
import { TableSkeleton } from '../../components/portal/Skeleton';
import { API_BASE } from '../../lib/api';

export default function BuilderMaterials() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('ultima_token');
    fetch(`${API_BASE}/builder/materials`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setRows(Array.isArray(d) ? d : []))
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { header: 'Material Name', accessor: 'material_name' },
    { header: 'Category', accessor: 'category' },
    { header: 'Approved Brand', accessor: 'approved_brand' },
    { header: 'Specification', accessor: 'specification' },
    { header: 'Unit', accessor: 'unit' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-nav text-2xl font-bold text-[#12372A]">Approved Materials</h1>
        <p className="text-xs text-[#64748B] mt-1">
          Company-approved construction materials, brands, and specifications prescribed by ULTIMA BUILDERS.
        </p>
      </div>
      {loading ? <TableSkeleton /> : <DataTable title="Approved Materials" columns={columns} data={rows} />}
    </div>
  );
}
