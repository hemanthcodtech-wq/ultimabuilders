import { useEffect, useState } from 'react';
import DataTable from '../../components/portal/DataTable';
import { TableSkeleton } from '../../components/portal/Skeleton';
import { API_BASE } from '../../lib/api';

const FRANCHISE_MODULES = {
  territory: {
    title: 'My Territory',
    description: 'Territory allocated by ULTIMA BUILDERS (read-only).',
    endpoint: '/franchise/territory',
    extract: (d) => (d?.territory_code ? [d] : []),
    columns: [
      { header: 'Territory ID', accessor: 'territory_code' },
      { header: 'State', accessor: 'state' },
      { header: 'District', accessor: 'district' },
      { header: 'City', accessor: 'city' },
      { header: 'Covered Areas', accessor: 'area_name' },
      { header: 'Pincodes', accessor: 'pincodes' },
    ],
  },
  leads: {
    title: 'Customer Leads',
    description: 'Assigned company leads and your independently generated leads.',
    endpoint: '/franchise/leads',
    columns: [
      { header: 'Lead ID', accessor: 'reference_id' },
      { header: 'Customer', accessor: 'full_name' },
      { header: 'Mobile', accessor: 'mobile' },
      { header: 'Location', accessor: 'location' },
      { header: 'Source', accessor: 'lead_source' },
      { header: 'Status', accessor: 'status' },
    ],
  },
  projects: {
    title: 'My Projects',
    description: 'Authorized construction projects in your territory.',
    endpoint: '/franchise/projects',
    columns: [
      { header: 'Project ID', accessor: 'project_code' },
      { header: 'Project Name', accessor: 'project_name' },
      { header: 'Customer', accessor: 'customer_name' },
      { header: 'Builder', accessor: 'builder_name' },
      { header: 'Progress', accessor: 'progress_percent', render: (r) => `${r.progress_percent ?? 0}%` },
      {
        header: 'Proofs',
        accessor: 'proof_urls',
        render: (r) =>
          Array.isArray(r.proof_urls) && r.proof_urls.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {r.proof_urls.map((url, idx) => (
                <a key={idx} href={url} target="_blank" rel="noopener noreferrer" className="text-[#12372A] underline font-semibold">
                  Proof {idx + 1}
                </a>
              ))}
            </div>
          ) : (
            <span className="text-[#64748B]">-</span>
          ),
      },
      { header: 'Status', accessor: 'status' },
    ],
  },
  builders: {
    title: 'Assigned Builders',
    description: 'Builders allocated to your territory by ULTIMA BUILDERS.',
    endpoint: '/franchise/builders',
    columns: [
      { header: 'Builder ID', accessor: 'builder_code' },
      { header: 'Company', accessor: 'company_name' },
      { header: 'Contact', accessor: 'builder_name' },
      { header: 'Experience', accessor: 'experience_years', render: (r) => `${r.experience_years} yrs` },
      { header: 'Status', accessor: 'account_status' },
    ],
  },
  quotations: {
    title: 'Quotations',
    description: 'Builder quotations for your territory projects.',
    endpoint: '/franchise/quotations',
    columns: [
      { header: 'Quotation ID', accessor: 'quotation_code' },
      { header: 'Project', accessor: 'project_name', render: (r) => r.project_code ? `${r.project_code} — ${r.project_name}` : '-' },
      { header: 'Customer', accessor: 'customer_name' },
      { header: 'Builder', accessor: 'builder_name' },
      { header: 'Amount', accessor: 'total_value', render: (r) => `₹${Number(r.total_value || 0).toLocaleString('en-IN')}` },
      {
        header: 'Document',
        accessor: 'document_url',
        render: (r) =>
          r.document_url ? (
            <a href={r.document_url} target="_blank" rel="noopener noreferrer" className="text-[#12372A] underline font-semibold">
              View Document
            </a>
          ) : (
            <span className="text-[#64748B]">-</span>
          ),
      },
      { header: 'Status', accessor: 'status' },
    ],
  },
  commissions: {
    title: 'My Commissions',
    description: '5% Territory Business & 7% Independent Business commission statements.',
    endpoint: '/franchise/commissions',
    columns: [
      { header: 'Commission ID', accessor: 'commission_code' },
      { header: 'Project', accessor: 'project_name' },
      { header: 'Source', accessor: 'business_source' },
      { header: 'Rate', accessor: 'rate_percent', render: (r) => `${r.rate_percent}%` },
      { header: 'Amount', accessor: 'commission_amount', render: (r) => `₹${Number(r.commission_amount).toLocaleString('en-IN')}` },
      { header: 'Status', accessor: 'status' },
    ],
  },
  payments: {
    title: 'Payment History',
    description: 'Franchise Fee and Commission Payouts recorded for your account.',
    endpoint: '/franchise/payments',
    columns: [
      { header: 'Txn Code', accessor: 'transaction_code' },
      { header: 'Type', accessor: 'transaction_type' },
      { header: 'Amount', accessor: 'amount', render: (r) => `₹${Number(r.amount || 0).toLocaleString('en-IN')}` },
      { header: 'Method', accessor: 'payment_method' },
      { header: 'Date & Time', accessor: 'created_at', render: (r) => (r.created_at ? new Date(r.created_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '-') },
      { header: 'Status', accessor: 'status' },
    ],
  },
  reports: {
    title: 'Business & Payment Reports',
    description: 'Filter by date range and export your payment & business statements to Excel or PDF.',
    endpoint: '/franchise/reports',
    columns: [
      { header: 'Txn Code', accessor: 'transaction_code' },
      { header: 'Type', accessor: 'transaction_type' },
      { header: 'Party', accessor: 'party_name' },
      { header: 'Amount', accessor: 'amount', render: (r) => `₹${Number(r.amount || 0).toLocaleString('en-IN')}` },
      { header: 'Method', accessor: 'payment_method' },
      { header: 'Date & Time', accessor: 'created_at', render: (r) => (r.created_at ? new Date(r.created_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '-') },
      { header: 'Status', accessor: 'status' },
    ],
  },
  materials: {
    title: 'Approved Materials',
    description: 'Company-approved construction materials, brands, and specifications.',
    endpoint: '/franchise/materials',
    columns: [
      { header: 'Material Name', accessor: 'material_name' },
      { header: 'Category', accessor: 'category' },
      { header: 'Approved Brand', accessor: 'approved_brand' },
      { header: 'Specification', accessor: 'specification' },
      { header: 'Unit', accessor: 'unit' },
    ],
  },
  marketing: {
    title: 'Marketing Materials',
    description: 'Company-approved brochures, elevation catalogues, and promotional assets.',
    endpoint: '/franchise/marketing',
    columns: [
      { header: 'Title', accessor: 'title' },
      { header: 'Category', accessor: 'category' },
      { header: 'File Type', accessor: 'file_type' },
      {
        header: 'Download',
        accessor: 'file_url',
        render: (r) =>
          r.file_url ? (
            <a href={r.file_url} target="_blank" rel="noopener noreferrer" className="text-[#12372A] underline font-semibold">
              Download
            </a>
          ) : (
            <span className="text-[#64748B]">-</span>
          ),
      },
    ],
  },
  notifications: {
    title: 'Notifications',
    description: 'Updates on lead assignments, commissions, and announcements.',
    endpoint: '/franchise/notifications',
    columns: [
      { header: 'Title', accessor: 'title' },
      { header: 'Category', accessor: 'category' },
      { header: 'Message', accessor: 'message' },
    ],
  },
  support: {
    title: 'Support Tickets',
    description: 'Raise and track support requests with ULTIMA BUILDERS.',
    endpoint: '/franchise/support',
    columns: [
      { header: 'Ticket ID', accessor: 'ticket_code' },
      { header: 'Subject', accessor: 'subject' },
      { header: 'Category', accessor: 'category' },
      { header: 'Priority', accessor: 'priority' },
      { header: 'Status', accessor: 'status' },
    ],
  },
};

export default function FranchiseModulePage({ moduleKey }) {
  const cfg = FRANCHISE_MODULES[moduleKey] || FRANCHISE_MODULES.leads;
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const token = localStorage.getItem('ultima_token');
    fetch(`${API_BASE}${cfg.endpoint}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setRows(cfg.extract ? cfg.extract(d) : Array.isArray(d) ? d : []))
      .catch(() => setRows([]))
      .finally(() => setLoading(false));
  }, [cfg]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-nav text-2xl font-bold text-[#12372A]">{cfg.title}</h1>
        <p className="text-xs text-[#64748B] mt-1">{cfg.description}</p>
      </div>

      {loading ? (
        <TableSkeleton />
      ) : (
        <DataTable title={cfg.title} columns={cfg.columns} data={rows} />
      )}
    </div>
  );
}
