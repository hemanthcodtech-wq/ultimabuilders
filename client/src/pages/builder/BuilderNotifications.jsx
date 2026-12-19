import { useEffect, useState } from 'react';
import DataTable from '../../components/portal/DataTable';
import { TableSkeleton } from '../../components/portal/Skeleton';
import { API_BASE } from '../../lib/api';

export default function BuilderNotifications() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('ultima_token');
    fetch(`${API_BASE}/builder/notifications`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setRows(Array.isArray(d) ? d : []))
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { header: 'Title', accessor: 'title' },
    { header: 'Category', accessor: 'category' },
    { header: 'Message', accessor: 'message' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-nav text-2xl font-bold text-[#111133]">Notifications</h1>
        <p className="text-xs text-[#64748B] mt-1">Project opportunities, quotation updates, and company announcements.</p>
      </div>
      {loading ? <TableSkeleton /> : <DataTable title="Notifications" columns={columns} data={rows} />}
    </div>
  );
}
