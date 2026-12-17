import { useEffect, useState } from 'react';
import DataTable from '../../components/portal/DataTable';
import { TableSkeleton } from '../../components/portal/Skeleton';
import { API_BASE } from '../../lib/api';

export default function BuilderQuotations() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('ultima_token');
    fetch(`${API_BASE}/builder/quotations`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setRows(Array.isArray(d) ? d : []))
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { header: 'Quotation ID', accessor: 'quotation_code' },
    { header: 'Project ID', accessor: 'project_code' },
    { header: 'Project Name', accessor: 'project_name' },
    { header: 'Location', accessor: 'location' },
    { header: 'Amount', accessor: 'total_value', render: (r) => `₹${Number(r.total_value || 0).toLocaleString('en-IN')}` },
    { header: 'Duration', accessor: 'duration_days', render: (r) => `${r.duration_days || '-'} days` },
    { header: 'Status', accessor: 'status' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-nav text-2xl font-bold text-[#12372A]">My Quotations</h1>
        <p className="text-xs text-[#64748B] mt-1">Track your submitted construction quotations and review statuses.</p>
      </div>
      {loading ? <TableSkeleton /> : <DataTable title="My Quotations" columns={columns} data={rows} />}
    </div>
  );
}
