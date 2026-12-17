import { useEffect, useState } from 'react';
import DataTable from '../../components/portal/DataTable';
import { TableSkeleton } from '../../components/portal/Skeleton';
import { API_BASE } from '../../lib/api';

const MODULE_CONFIG = {
  leads: {
    title: 'Customers & Leads',
    description: 'Manage company-generated and franchise-generated customer enquiries.',
    endpoint: '/admin/leads',
    columns: [
      { header: 'Ref ID', accessor: 'reference_id' },
      { header: 'Customer', accessor: 'full_name' },
      { header: 'Mobile', accessor: 'mobile' },
      { header: 'Location', accessor: 'location' },
      { header: 'Source', accessor: 'lead_source' },
      { header: 'Status', accessor: 'status' },
      {
        header: 'Actions',
        accessor: 'id',
        render: (r) => (
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('lead-view', { detail: r }))}
            className="px-2.5 py-1 bg-[#12372A] text-[#FAF8F2] text-[11px] font-semibold"
          >
            View
          </button>
        ),
      },
    ],
  },
  franchises: {
    title: 'Franchise Management',
    description: 'Review pending franchise applications and manage active franchise partners.',
    endpoint: '/admin/franchises',
    extract: (d) => d.applications || [],
    columns: [
      { header: 'Ref ID', accessor: 'reference_id' },
      { header: 'Applicant', accessor: 'full_name' },
      { header: 'Mobile', accessor: 'mobile' },
      { header: 'Email', accessor: 'email' },
      { header: 'State / District', accessor: 'state', render: (r) => [r.state, r.district].filter(Boolean).join(', ') || '-' },
      { header: 'City / Territory', accessor: 'territory', render: (r) => r.territory || r.city || '-' },
      { header: 'Office Space', accessor: 'office_space' },
      { header: 'Status', accessor: 'status' },
      {
        header: 'Actions',
        accessor: 'id',
        render: (r) => (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('franchise-view', { detail: r }))}
              className="px-2.5 py-1 bg-[#12372A] text-[#FAF8F2] text-[11px] font-semibold"
            >
              View
            </button>
            {r.status === 'pending_review' && (
              <>
                <button
                  type="button"
                  disabled={window.__ultimaActionId === r.id}
                  onClick={() => window.dispatchEvent(new CustomEvent('franchise-action', { detail: { id: r.id, status: 'approved' } }))}
                  className="px-2.5 py-1 bg-[#15803D] text-white text-[11px] font-semibold disabled:opacity-50"
                >
                  {window.__ultimaActionId === r.id ? 'Processing...' : 'Approve'}
                </button>
                <button
                  type="button"
                  disabled={window.__ultimaActionId === r.id}
                  onClick={() => window.dispatchEvent(new CustomEvent('franchise-action', { detail: { id: r.id, status: 'rejected' } }))}
                  className="px-2.5 py-1 bg-[#DC2626] text-white text-[11px] font-semibold disabled:opacity-50"
                >
                  {window.__ultimaActionId === r.id ? 'Processing...' : 'Reject'}
                </button>
              </>
            )}
          </div>
        ),
      },
    ],
  },
  territories: {
    title: 'Territory Management',
    description: 'Create and assign construction territories across states and cities.',
    endpoint: '/admin/territories',
    columns: [
      { header: 'Code', accessor: 'territory_code' },
      { header: 'State', accessor: 'state' },
      { header: 'District', accessor: 'district' },
      { header: 'City', accessor: 'city' },
      { header: 'Area', accessor: 'area_name' },
      { header: 'Status', accessor: 'status' },
    ],
  },
  builders: {
    title: 'Builder Management',
    description: 'Manage registered builders, ₹1,00,000 security deposits, and applications.',
    endpoint: '/admin/builders',
    extract: (d) => d.applications || [],
    columns: [
      { header: 'Ref ID', accessor: 'reference_id' },
      { header: 'Company', accessor: 'company_name' },
      { header: 'Contact', accessor: 'full_name' },
      { header: 'Phone', accessor: 'phone' },
      { header: 'City', accessor: 'city' },
      { header: 'Status', accessor: 'status' },
      {
        header: 'Actions',
        accessor: 'id',
        render: (r) => (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('builder-view', { detail: r }))}
              className="px-2.5 py-1 bg-[#12372A] text-[#FAF8F2] text-[11px] font-semibold"
            >
              View
            </button>
            {r.status === 'pending_verification' && (
              <>
                <button
                  type="button"
                  disabled={window.__ultimaActionId === r.id}
                  onClick={() => window.dispatchEvent(new CustomEvent('builder-action', { detail: { id: r.id, status: 'approved' } }))}
                  className="px-2.5 py-1 bg-[#15803D] text-white text-[11px] font-semibold disabled:opacity-50"
                >
                  {window.__ultimaActionId === r.id ? 'Processing...' : 'Approve'}
                </button>
                <button
                  type="button"
                  disabled={window.__ultimaActionId === r.id}
                  onClick={() => window.dispatchEvent(new CustomEvent('builder-action', { detail: { id: r.id, status: 'rejected' } }))}
                  className="px-2.5 py-1 bg-[#DC2626] text-white text-[11px] font-semibold disabled:opacity-50"
                >
                  {window.__ultimaActionId === r.id ? 'Processing...' : 'Reject'}
                </button>
              </>
            )}
          </div>
        ),
      },
    ],
  },
  projects: {
    title: 'Construction Projects',
    description: 'Track ongoing, upcoming, completed, and delayed construction projects.',
    endpoint: '/admin/projects',
    columns: [
      { header: 'Code', accessor: 'project_code' },
      { header: 'Project', accessor: 'project_name' },
      { header: 'Customer', accessor: 'customer_name' },
      { header: 'Location', accessor: 'location' },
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
      {
        header: 'Actions',
        accessor: 'id',
        render: (r) => (
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('project-edit', { detail: r }))}
            className="px-2.5 py-1 bg-[#12372A] text-[#FAF8F2] text-[11px] font-semibold"
          >
            Edit
          </button>
        ),
      },
    ],
  },
  quotations: {
    title: 'Quotation Management',
    description: 'Compare builder quotations, finalize & assign one builder per project, and reject competing bids.',
    endpoint: '/admin/quotations',
    columns: [
      { header: 'Code', accessor: 'quotation_code' },
      { header: 'Project', accessor: 'project_name', render: (r) => r.project_code ? `${r.project_code} — ${r.project_name}` : '-' },
      { header: 'Builder', accessor: 'builder_name' },
      { header: 'Area (Sq Ft)', accessor: 'area_sqft' },
      { header: 'Total Value', accessor: 'total_value', render: (r) => `₹${Number(r.total_value || 0).toLocaleString('en-IN')}` },
      {
        header: 'Document',
        accessor: 'document_url',
        render: (r) =>
          r.document_url ? (
            <a
              href={r.document_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#12372A] underline font-semibold hover:text-[#C5A46D]"
            >
              View Document
            </a>
          ) : (
            <span className="text-[#64748B]">-</span>
          ),
      },
      { header: 'Status', accessor: 'status' },
      {
        header: 'Actions',
        accessor: 'id',
        render: (r) =>
          r.status !== 'Approved' && r.status !== 'Rejected' ? (
            <button
              type="button"
              disabled={window.__ultimaActionId === r.id}
              onClick={() => window.dispatchEvent(new CustomEvent('quotation-finalize', { detail: { id: r.id } }))}
              className="px-2.5 py-1 bg-[#15803D] text-white text-[11px] font-semibold disabled:opacity-50"
            >
              {window.__ultimaActionId === r.id ? 'Finalizing...' : 'Finalize & Assign'}
            </button>
          ) : (
            <span className="text-[11px] text-[#64748B]">{r.status}</span>
          ),
      },
    ],
  },
  inspections: {
    title: 'Quality Inspections',
    description: 'Review builder progress & site proofs, and approve (Pass) or reject (Fail) stage inspections.',
    endpoint: '/admin/inspections',
    columns: [
      { header: 'Code', accessor: 'inspection_code' },
      { header: 'Project', accessor: 'project_name', render: (r) => (r.project_code ? `${r.project_code} — ${r.project_name}` : '-') },
      { header: 'Stage', accessor: 'stage' },
      { header: 'Builder / Inspector', accessor: 'inspector_name' },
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
      {
        header: 'Actions',
        accessor: 'id',
        render: (r) =>
          r.status === 'Pending Inspection' || r.status === 'Scheduled' ? (
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('inspection-action', { detail: { id: r.id, status: 'Passed' } }))}
                className="px-2.5 py-1 bg-[#15803D] text-white text-[11px] font-semibold"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('inspection-action', { detail: { id: r.id, status: 'Failed' } }))}
                className="px-2.5 py-1 bg-[#DC2626] text-white text-[11px] font-semibold"
              >
                Reject
              </button>
            </div>
          ) : (
            <span className="text-[11px] text-[#64748B]">{r.status}</span>
          ),
      },
    ],
  },
  commissions: {
    title: 'Commission Management',
    description: 'Verify and settle 5% territory and 7% independent business commissions.',
    endpoint: '/admin/commissions',
    columns: [
      { header: 'Code', accessor: 'commission_code' },
      { header: 'Franchise', accessor: 'franchise_name' },
      { header: 'Source', accessor: 'business_source' },
      { header: 'Rate', accessor: 'rate_percent', render: (r) => `${r.rate_percent}%` },
      { header: 'Amount', accessor: 'commission_amount', render: (r) => `₹${Number(r.commission_amount).toLocaleString('en-IN')}` },
      { header: 'Status', accessor: 'status' },
    ],
  },
  payments: {
    title: 'Payments & Deposits',
    description: 'Track construction payments, ₹2,00,000 franchise fees, and ₹1,00,000 builder deposits.',
    endpoint: '/admin/payments',
    columns: [
      { header: 'Txn Code', accessor: 'transaction_code' },
      { header: 'Type', accessor: 'transaction_type' },
      { header: 'Party', accessor: 'party_name' },
      { header: 'Amount', accessor: 'amount', render: (r) => `₹${Number(r.amount).toLocaleString('en-IN')}` },
      { header: 'Method', accessor: 'payment_method' },
      {
        header: 'Date & Time',
        accessor: 'created_at',
        render: (r) => (r.created_at ? new Date(r.created_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '-'),
      },
      { header: 'Status', accessor: 'status' },
    ],
  },
  claims: {
    title: 'Warranty & Delay Compensation Claims',
    description: 'Manage 10-year structural warranty claims and ₹20,000 monthly delay compensation.',
    endpoint: '/admin/claims',
    columns: [
      { header: 'Claim Code', accessor: 'claim_code' },
      { header: 'Type', accessor: 'claim_type' },
      { header: 'Customer', accessor: 'customer_name' },
      { header: 'Project', accessor: 'project_code' },
      {
        header: 'Images',
        accessor: 'image_urls',
        render: (r) =>
          Array.isArray(r.image_urls) && r.image_urls.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {r.image_urls.map((url, idx) => (
                <a key={idx} href={url} target="_blank" rel="noopener noreferrer" className="text-[#12372A] underline font-semibold">
                  Img {idx + 1}
                </a>
              ))}
            </div>
          ) : (
            <span className="text-[#64748B]">-</span>
          ),
      },
      { header: 'Status', accessor: 'status' },
      {
        header: 'Actions',
        accessor: 'id',
        render: (r) =>
          r.status === 'Under Review' ? (
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('claim-action', { detail: { id: r.id, status: 'Approved' } }))}
                className="px-2.5 py-1 bg-[#15803D] text-white text-[11px] font-semibold"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('claim-action', { detail: { id: r.id, status: 'Rejected' } }))}
                className="px-2.5 py-1 bg-[#DC2626] text-white text-[11px] font-semibold"
              >
                Reject
              </button>
            </div>
          ) : (
            <span className="text-[11px] text-[#64748B]">{r.status}</span>
          ),
      },
    ],
  },
  reports: {
    title: 'Revenue & Reports',
    description: 'Exportable financial, lead conversion, and territory performance reports.',
    endpoint: '/admin/payments',
    columns: [
      { header: 'Txn Code', accessor: 'transaction_code' },
      { header: 'Type', accessor: 'transaction_type' },
      { header: 'Amount', accessor: 'amount' },
      { header: 'Date', accessor: 'payment_date' },
      { header: 'Status', accessor: 'status' },
    ],
  },
  website: {
    title: 'Website & Marketing Materials',
    description: 'Upload company-approved brochures, posters, and catalogues for Franchise Partners.',
    endpoint: '/admin/marketing',
    columns: [
      { header: 'Title', accessor: 'title' },
      { header: 'Category', accessor: 'category' },
      { header: 'File Type', accessor: 'file_type' },
      {
        header: 'File',
        accessor: 'file_url',
        render: (r) =>
          r.file_url ? (
            <a href={r.file_url} target="_blank" rel="noopener noreferrer" className="text-[#12372A] underline font-semibold">
              View / Download
            </a>
          ) : (
            <span className="text-[#64748B]">-</span>
          ),
      },
    ],
  },
  notifications: {
    title: 'Notifications',
    description: 'Broadcast announcements to franchise partners and internal teams.',
    endpoint: '/admin/notifications',
    columns: [
      { header: 'Title', accessor: 'title' },
      { header: 'Category', accessor: 'category' },
      { header: 'Target', accessor: 'target_role' },
      { header: 'Message', accessor: 'message' },
    ],
  },
  elevations: {
    title: 'Elevation Designs',
    description: 'Upload architectural elevation concepts for the public /elevations showcase.',
    endpoint: '/admin/elevations',
    columns: [
      { header: 'Title', accessor: 'title' },
      { header: 'Category', accessor: 'category' },
      { header: 'Style', accessor: 'style' },
      { header: 'Floors', accessor: 'floors' },
      { header: 'Plot Dimensions', accessor: 'plot_dimensions' },
      {
        header: 'Image',
        accessor: 'image_url',
        render: (r) =>
          r.image_url ? (
            <a href={r.image_url} target="_blank" rel="noopener noreferrer" className="text-[#12372A] underline font-semibold">
              View Image
            </a>
          ) : (
            <span className="text-[#64748B]">-</span>
          ),
      },
    ],
  },
  materials: {
    title: 'Approved Materials',
    description: 'Manage company-approved construction materials, brands, and specifications.',
    endpoint: '/admin/materials',
    columns: [
      { header: 'Material Name', accessor: 'material_name' },
      { header: 'Category', accessor: 'category' },
      { header: 'Approved Brand', accessor: 'approved_brand' },
      { header: 'Specification', accessor: 'specification' },
      { header: 'Unit', accessor: 'unit' },
    ],
  },
  settings: {
    title: 'Company Settings',
    description: 'Configure default franchise fees, commission rates, warranty, and delay compensation.',
    endpoint: '/admin/settings',
    columns: [
      { header: 'Setting Key', accessor: 'key' },
      { header: 'Configured Value', accessor: 'value' },
    ],
  },
};

export default function AdminModulePage({ moduleKey }) {
  const cfg = MODULE_CONFIG[moduleKey] || MODULE_CONFIG.leads;
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [projectFilter, setProjectFilter] = useState('');
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [savingTerritory, setSavingTerritory] = useState(false);
  const [uploadingMarketing, setUploadingMarketing] = useState(false);
  const [marketingForm, setMarketingForm] = useState({ title: '', category: 'Company Brochures', file_type: 'PDF', file: null });
  const [savingClaim, setSavingClaim] = useState(false);
  const [claimForm, setClaimForm] = useState({ claim_type: '10-Year Structural Warranty', customer_name: '', project_code: '', amount: '', description: '' });
  const [savingMaterial, setSavingMaterial] = useState(false);
  const [materialForm, setMaterialForm] = useState({ material_name: '', category: 'Cement', approved_brand: '', specification: '', unit: 'Bag' });
  const [savingElevation, setSavingElevation] = useState(false);
  const [elevationForm, setElevationForm] = useState({ title: '', category: 'Modern Elevations', style: 'Contemporary', floors: 'G + 1', plot_dimensions: '', image: null });
  const [savingProject, setSavingProject] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [projectForm, setProjectForm] = useState({ project_name: '', customer_name: '', location: '', built_up_area: '', floors: 'G + 1', property_type: 'Luxury Villa', image: null });
  const [savingPayment, setSavingPayment] = useState(false);
  const [projectsList, setProjectsList] = useState([]);
  const [buildersList, setBuildersList] = useState([]);
  const [commissionsList, setCommissionsList] = useState([]);
  const [franchiseSearch, setFranchiseSearch] = useState('');
  const [builderSearch, setBuilderSearch] = useState('');
  const [paymentForm, setPaymentForm] = useState({
    transaction_type: 'Construction Payment',
    party_name: '',
    amount: '',
    payment_method: 'Bank Transfer',
    transaction_reference: '',
    project_id: '',
    business_source: 'Territory',
  });
  const [selectedApp, setSelectedApp] = useState(null);
  const [selectedBuilder, setSelectedBuilder] = useState(null);
  const [selectedLead, setSelectedLead] = useState(null);
  const [franchisesList, setFranchisesList] = useState([]);
  const [assignFranchiseId, setAssignFranchiseId] = useState('');
  const [assignProjectName, setAssignProjectName] = useState('');
  const [convertingLead, setConvertingLead] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [newTerritory, setNewTerritory] = useState({
    state: '',
    district: '',
    city: '',
    area_name: '',
    pincodes: '',
    status: 'Available',
  });

  const fetchRows = () => {
    setLoading(true);
    const token = localStorage.getItem('ultima_token');
    fetch(`${API_BASE}${cfg.endpoint}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setRows(cfg.extract ? cfg.extract(d) : Array.isArray(d) ? d : []))
      .catch(() => setRows([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRows();

    const onAction = async (e) => {
      const { id, status } = e.detail;
      window.__ultimaActionId = id;
      setActionLoadingId(id);
      try {
        const token = localStorage.getItem('ultima_token');
        await fetch(`${API_BASE}/admin/franchises/applications/${id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        });
        setSelectedApp(null);
        fetchRows();
      } finally {
        window.__ultimaActionId = null;
        setActionLoadingId(null);
      }
    };
    const onBuilderAction = async (e) => {
      const { id, status } = e.detail;
      window.__ultimaActionId = id;
      setActionLoadingId(id);
      try {
        const token = localStorage.getItem('ultima_token');
        await fetch(`${API_BASE}/admin/builders/applications/${id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        });
        fetchRows();
      } finally {
        window.__ultimaActionId = null;
        setActionLoadingId(null);
      }
    };
    const onQuotationFinalize = async (e) => {
      const { id } = e.detail;
      window.__ultimaActionId = id;
      setActionLoadingId(id);
      try {
        const token = localStorage.getItem('ultima_token');
        await fetch(`${API_BASE}/admin/quotations/${id}/finalize`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchRows();
      } finally {
        window.__ultimaActionId = null;
        setActionLoadingId(null);
      }
    };
    const onView = (e) => setSelectedApp(e.detail);
    const onBuilderView = (e) => setSelectedBuilder(e.detail);
    const onLeadView = (e) => {
      setSelectedLead(e.detail);
      setAssignFranchiseId(String(e.detail.assigned_franchise_id || ''));
      setAssignProjectName(`${e.detail.full_name} — ${e.detail.property_type || 'Construction'}`);
    };
    if (moduleKey === 'leads') {
      const token = localStorage.getItem('ultima_token');
      fetch(`${API_BASE}/admin/franchises`, { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => r.json())
        .then((d) => setFranchisesList(d.partners || []))
        .catch(() => setFranchisesList([]));
      fetch(`${API_BASE}/admin/builders`, { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => r.json())
        .then((d) => setBuildersList(d.builders || []))
        .catch(() => setBuildersList([]));
      fetch(`${API_BASE}/admin/commissions`, { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => r.json())
        .then((d) => setCommissionsList(Array.isArray(d) ? d : []))
        .catch(() => setCommissionsList([]));
    }
    if (moduleKey === 'payments') {
      const token = localStorage.getItem('ultima_token');
      fetch(`${API_BASE}/admin/projects`, { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => r.json())
        .then((d) => setProjectsList(Array.isArray(d) ? d : []))
        .catch(() => setProjectsList([]));
      fetch(`${API_BASE}/admin/franchises`, { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => r.json())
        .then((d) => setFranchisesList(d.partners || []))
        .catch(() => setFranchisesList([]));
      fetch(`${API_BASE}/admin/builders`, { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => r.json())
        .then((d) => setBuildersList(d.builders || []))
        .catch(() => setBuildersList([]));
      fetch(`${API_BASE}/admin/commissions`, { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => r.json())
        .then((d) => setCommissionsList(Array.isArray(d) ? d : []))
        .catch(() => setCommissionsList([]));
    }
    const onClaimAction = async (e) => {
      const { id, status } = e.detail;
      const token = localStorage.getItem('ultima_token');
      await fetch(`${API_BASE}/admin/claims/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status }),
      });
      fetchRows();
    };
    const onInspectionAction = async (e) => {
      const { id, status } = e.detail;
      const token = localStorage.getItem('ultima_token');
      await fetch(`${API_BASE}/admin/inspections/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status }),
      });
      fetchRows();
    };
    const onProjectEdit = (e) => setEditingProject({ ...e.detail });
    window.addEventListener('project-edit', onProjectEdit);
    window.addEventListener('inspection-action', onInspectionAction);
    window.addEventListener('claim-action', onClaimAction);
    window.addEventListener('franchise-action', onAction);
    window.addEventListener('builder-action', onBuilderAction);
    window.addEventListener('quotation-finalize', onQuotationFinalize);
    window.addEventListener('franchise-view', onView);
    window.addEventListener('builder-view', onBuilderView);
    window.addEventListener('lead-view', onLeadView);
    return () => {
      window.removeEventListener('project-edit', onProjectEdit);
      window.removeEventListener('inspection-action', onInspectionAction);
      window.removeEventListener('claim-action', onClaimAction);
      window.removeEventListener('franchise-action', onAction);
      window.removeEventListener('builder-action', onBuilderAction);
      window.removeEventListener('quotation-finalize', onQuotationFinalize);
      window.removeEventListener('franchise-view', onView);
      window.removeEventListener('builder-view', onBuilderView);
      window.removeEventListener('lead-view', onLeadView);
    };
  }, [cfg]);

  const handleCreateTerritory = async (e) => {
    e.preventDefault();
    setSavingTerritory(true);
    try {
      const token = localStorage.getItem('ultima_token');
      const res = await fetch(`${API_BASE}/admin/territories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newTerritory),
      });
      if (res.ok) {
        setCreateOpen(false);
        setNewTerritory({ state: '', district: '', city: '', area_name: '', pincodes: '', status: 'Available' });
        fetchRows();
      }
    } finally {
      setSavingTerritory(false);
    }
  };

  const handleUploadMarketing = async (e) => {
    e.preventDefault();
    setUploadingMarketing(true);
    try {
      const token = localStorage.getItem('ultima_token');
      const fd = new FormData();
      fd.append('title', marketingForm.title);
      fd.append('category', marketingForm.category);
      fd.append('file_type', marketingForm.file_type);
      if (marketingForm.file) fd.append('file', marketingForm.file);
      const res = await fetch(`${API_BASE}/admin/marketing`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      if (res.ok) {
        setCreateOpen(false);
        setMarketingForm({ title: '', category: 'Company Brochures', file_type: 'PDF', file: null });
        fetchRows();
      }
    } finally {
      setUploadingMarketing(false);
    }
  };

  const handleCreateClaim = async (e) => {
    e.preventDefault();
    setSavingClaim(true);
    try {
      const token = localStorage.getItem('ultima_token');
      const res = await fetch(`${API_BASE}/admin/claims`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(claimForm),
      });
      if (res.ok) {
        setCreateOpen(false);
        setClaimForm({ claim_type: '10-Year Structural Warranty', customer_name: '', project_code: '', amount: '', description: '' });
        fetchRows();
      }
    } finally {
      setSavingClaim(false);
    }
  };

  const handleCreateMaterial = async (e) => {
    e.preventDefault();
    setSavingMaterial(true);
    try {
      const token = localStorage.getItem('ultima_token');
      const res = await fetch(`${API_BASE}/admin/materials`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(materialForm),
      });
      if (res.ok) {
        setCreateOpen(false);
        setMaterialForm({ material_name: '', category: 'Cement', approved_brand: '', specification: '', unit: 'Bag' });
        fetchRows();
      }
    } finally {
      setSavingMaterial(false);
    }
  };

  const handleCreatePayment = async (e) => {
    e.preventDefault();
    setSavingPayment(true);
    try {
      const token = localStorage.getItem('ultima_token');
      const res = await fetch(`${API_BASE}/admin/payments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          ...paymentForm,
          project_id: paymentForm.project_id ? Number(paymentForm.project_id) : null,
        }),
      });
      if (res.ok) {
        setCreateOpen(false);
        setPaymentForm({
          transaction_type: 'Construction Payment',
          party_name: '',
          amount: '',
          payment_method: 'Bank Transfer',
          transaction_reference: '',
          project_id: '',
          business_source: 'Territory',
        });
        setFranchiseSearch('');
        setBuilderSearch('');
        fetchRows();
      }
    } finally {
      setSavingPayment(false);
    }
  };

  const handleCreateElevation = async (e) => {
    e.preventDefault();
    setSavingElevation(true);
    try {
      const token = localStorage.getItem('ultima_token');
      const fd = new FormData();
      fd.append('title', elevationForm.title);
      fd.append('category', elevationForm.category);
      fd.append('style', elevationForm.style);
      fd.append('floors', elevationForm.floors);
      fd.append('plot_dimensions', elevationForm.plot_dimensions);
      if (elevationForm.image) fd.append('image', elevationForm.image);
      const res = await fetch(`${API_BASE}/admin/elevations`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      if (res.ok) {
        setCreateOpen(false);
        setElevationForm({ title: '', category: 'Modern Elevations', style: 'Contemporary', floors: 'G + 1', plot_dimensions: '', image: null });
        fetchRows();
      }
    } finally {
      setSavingElevation(false);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    setSavingProject(true);
    try {
      const token = localStorage.getItem('ultima_token');
      const fd = new FormData();
      fd.append('project_name', projectForm.project_name);
      fd.append('customer_name', projectForm.customer_name);
      fd.append('location', projectForm.location);
      fd.append('built_up_area', projectForm.built_up_area);
      fd.append('floors', projectForm.floors);
      fd.append('property_type', projectForm.property_type);
      if (projectForm.image) fd.append('image', projectForm.image);
      const res = await fetch(`${API_BASE}/admin/projects`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      if (res.ok) {
        setCreateOpen(false);
        setProjectForm({ project_name: '', customer_name: '', location: '', built_up_area: '', floors: 'G + 1', property_type: 'Luxury Villa', image: null });
        fetchRows();
      }
    } finally {
      setSavingProject(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-nav text-2xl font-bold text-[#12372A]">{cfg.title}</h1>
          <p className="text-xs text-[#64748B] mt-1">{cfg.description}</p>
        </div>
        {(moduleKey === 'territories' || moduleKey === 'website' || moduleKey === 'claims' || moduleKey === 'materials' || moduleKey === 'payments' || moduleKey === 'elevations' || moduleKey === 'projects') && (
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="px-4 py-2 bg-[#12372A] text-[#FAF8F2] text-xs font-semibold uppercase tracking-wider"
          >
            {moduleKey === 'website'
              ? '+ Upload Marketing Material'
              : moduleKey === 'claims'
              ? '+ Add Record'
              : moduleKey === 'materials'
              ? '+ Add Material'
              : moduleKey === 'payments'
              ? '+ Record Payment'
              : moduleKey === 'elevations'
              ? '+ Add Elevation'
              : moduleKey === 'projects'
              ? '+ Create Project'
              : '+ Create New Territory'}
          </button>
        )}
      </div>

      {createOpen && moduleKey === 'elevations' && (
        <form onSubmit={handleCreateElevation} className="bg-white border border-[#C5A46D] p-5 space-y-4 text-xs">
          <p className="font-semibold uppercase tracking-wider text-[#12372A]">Add Elevation Design</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input required placeholder="Elevation Title *" value={elevationForm.title} onChange={(e) => setElevationForm((p) => ({ ...p, title: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <select value={elevationForm.category} onChange={(e) => setElevationForm((p) => ({ ...p, category: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
              <option>Modern Elevations</option>
              <option>Villa Elevations</option>
              <option>Duplex Elevations</option>
              <option>Luxury Elevations</option>
              <option>Minimalist Elevations</option>
              <option>Traditional Elevations</option>
            </select>
            <input placeholder="Architectural Style" value={elevationForm.style} onChange={(e) => setElevationForm((p) => ({ ...p, style: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input placeholder="Floors (e.g. G + 1)" value={elevationForm.floors} onChange={(e) => setElevationForm((p) => ({ ...p, floors: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input placeholder="Plot Dimensions (e.g. 40 × 60 ft)" value={elevationForm.plot_dimensions} onChange={(e) => setElevationForm((p) => ({ ...p, plot_dimensions: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input required type="file" accept="image/*" onChange={(e) => setElevationForm((p) => ({ ...p, image: e.target.files?.[0] || null }))} className="px-3 py-1.5 border border-[#E5E7EB] bg-[#FAF8F2]" />
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={savingElevation} className="px-4 py-2 bg-[#C5A46D] text-[#09251B] font-semibold disabled:opacity-50">
              {savingElevation ? 'Uploading...' : 'Save Elevation'}
            </button>
            <button type="button" onClick={() => setCreateOpen(false)} className="px-4 py-2 border border-[#E5E7EB]">Cancel</button>
          </div>
        </form>
      )}

      {createOpen && moduleKey === 'projects' && (
        <form onSubmit={handleCreateProject} className="bg-white border border-[#C5A46D] p-5 space-y-4 text-xs">
          <p className="font-semibold uppercase tracking-wider text-[#12372A]">Create Construction Project</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input required placeholder="Project Name *" value={projectForm.project_name} onChange={(e) => setProjectForm((p) => ({ ...p, project_name: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input placeholder="Customer Name" value={projectForm.customer_name} onChange={(e) => setProjectForm((p) => ({ ...p, customer_name: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input required placeholder="Location *" value={projectForm.location} onChange={(e) => setProjectForm((p) => ({ ...p, location: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input placeholder="Built-Up Area (e.g. 3200 Sq. Ft.)" value={projectForm.built_up_area} onChange={(e) => setProjectForm((p) => ({ ...p, built_up_area: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input placeholder="Floors (e.g. G + 2)" value={projectForm.floors} onChange={(e) => setProjectForm((p) => ({ ...p, floors: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input type="file" accept="image/*" onChange={(e) => setProjectForm((p) => ({ ...p, image: e.target.files?.[0] || null }))} className="px-3 py-1.5 border border-[#E5E7EB] bg-[#FAF8F2]" />
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={savingProject} className="px-4 py-2 bg-[#C5A46D] text-[#09251B] font-semibold disabled:opacity-50">
              {savingProject ? 'Creating...' : 'Save & Publish Project'}
            </button>
            <button type="button" onClick={() => setCreateOpen(false)} className="px-4 py-2 border border-[#E5E7EB]">Cancel</button>
          </div>
        </form>
      )}

      {createOpen && moduleKey === 'payments' && (
        <form onSubmit={handleCreatePayment} className="bg-white border border-[#C5A46D] p-5 space-y-4 text-xs">
          <p className="font-semibold uppercase tracking-wider text-[#12372A]">Record Payment</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select value={paymentForm.transaction_type} onChange={(e) => setPaymentForm((p) => ({ ...p, transaction_type: e.target.value, party_name: '' }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
              <option>Construction Payment</option>
              <option>Franchise Fee</option>
              <option>Builder Security Deposit</option>
              <option>Commission Payout</option>
              <option>Deposit Refund</option>
              <option>Delay Compensation</option>
            </select>
            {(paymentForm.transaction_type === 'Franchise Fee' || paymentForm.transaction_type === 'Commission Payout') ? (
              <>
                <input
                  placeholder="Search franchise name / code..."
                  value={franchiseSearch}
                  onChange={(e) => setFranchiseSearch(e.target.value)}
                  className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]"
                />
                <select
                  required
                  value={paymentForm.party_name}
                  onChange={(e) => {
                    const val = e.target.value;
                    const matchedFr = franchisesList.find((f) => `${f.partner_name} (${f.franchise_code})` === val);
                    const pendingAmt = matchedFr
                      ? commissionsList
                          .filter((c) => c.franchise_id === matchedFr.id)
                          .reduce((sum, c) => sum + (Number(c.commission_amount || 0) - Number(c.amount_paid || 0)), 0)
                      : 0;
                    setPaymentForm((p) => ({
                      ...p,
                      party_name: val,
                      amount: p.transaction_type === 'Commission Payout' && pendingAmt > 0 ? String(pendingAmt) : p.amount,
                    }));
                  }}
                  className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]"
                >
                  <option value="">Select Franchise Partner *</option>
                  {franchisesList
                    .filter((f) =>
                      `${f.partner_name} ${f.franchise_code}`.toLowerCase().includes(franchiseSearch.toLowerCase())
                    )
                    .map((f) => (
                      <option key={f.id} value={`${f.partner_name} (${f.franchise_code})`}>
                        {f.partner_name} ({f.franchise_code})
                      </option>
                    ))}
                </select>
                {paymentForm.transaction_type === 'Commission Payout' && paymentForm.party_name && (() => {
                  const matchedFr = franchisesList.find((f) => `${f.partner_name} (${f.franchise_code})` === paymentForm.party_name);
                  const pendingAmt = matchedFr
                    ? commissionsList
                        .filter((c) => c.franchise_id === matchedFr.id)
                        .reduce((sum, c) => sum + (Number(c.commission_amount || 0) - Number(c.amount_paid || 0)), 0)
                    : 0;
                  return (
                    <div className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FAF8F2] text-[11px] flex items-center justify-between">
                      <span>Pending Commission:</span>
                      <strong className="text-[#12372A]">₹{pendingAmt.toLocaleString('en-IN')}</strong>
                    </div>
                  );
                })()}
              </>
            ) : (paymentForm.transaction_type === 'Builder Security Deposit' || paymentForm.transaction_type === 'Deposit Refund') ? (
              <>
                <input
                  placeholder="Search builder company / code..."
                  value={builderSearch}
                  onChange={(e) => setBuilderSearch(e.target.value)}
                  className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]"
                />
                <select
                  required
                  value={paymentForm.party_name}
                  onChange={(e) => setPaymentForm((p) => ({ ...p, party_name: e.target.value }))}
                  className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]"
                >
                  <option value="">Select Builder *</option>
                  {buildersList
                    .filter((b) =>
                      `${b.company_name} ${b.builder_name} ${b.builder_code}`.toLowerCase().includes(builderSearch.toLowerCase())
                    )
                    .map((b) => (
                      <option key={b.id} value={`${b.company_name} (${b.builder_code})`}>
                        {b.company_name} ({b.builder_code})
                      </option>
                    ))}
                </select>
              </>
            ) : (
              <input required placeholder="Party / Customer / Builder Name *" value={paymentForm.party_name} onChange={(e) => setPaymentForm((p) => ({ ...p, party_name: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            )}
            <input required type="number" placeholder="Amount (₹) *" value={paymentForm.amount} onChange={(e) => setPaymentForm((p) => ({ ...p, amount: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <select value={paymentForm.payment_method} onChange={(e) => setPaymentForm((p) => ({ ...p, payment_method: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
              <option>Bank Transfer</option>
              <option>UPI</option>
              <option>Cheque</option>
              <option>RTGS / NEFT</option>
            </select>
            <input
              placeholder="Transaction ID / UTR / Ref (Optional)"
              value={paymentForm.transaction_reference}
              onChange={(e) => setPaymentForm((p) => ({ ...p, transaction_reference: e.target.value }))}
              className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]"
            />
            {paymentForm.transaction_type === 'Construction Payment' && (
              <>
                <select
                  value={paymentForm.project_id}
                  onChange={(e) => {
                    const pid = e.target.value;
                    const proj = projectsList.find((pr) => String(pr.id) === pid);
                    const autoSource = proj?.lead_source === 'Franchise' ? 'Independent' : 'Territory';
                    setPaymentForm((p) => ({
                      ...p,
                      project_id: pid,
                      party_name: proj?.customer_name || p.party_name,
                      business_source: autoSource,
                    }));
                  }}
                  className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]"
                >
                  <option value="">Select Project (for Franchise %)</option>
                  {projectsList.map((pr) => (
                    <option key={pr.id} value={pr.id}>
                      {pr.project_code} — {pr.project_name}
                    </option>
                  ))}
                </select>
                {(() => {
                  const selProj = projectsList.find((pr) => String(pr.id) === String(paymentForm.project_id));
                  if (!selProj) return null;
                  return (
                    <div className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FAF8F2] text-[11px] flex items-center justify-between">
                      <span>
                        Franchise: <strong>{selProj.franchise_name || 'Unassigned'}</strong>
                      </span>
                      <span className="text-[#12372A] font-semibold">
                        {paymentForm.business_source === 'Independent' ? 'Independent (7%)' : 'Company / Territory (5%)'}
                      </span>
                    </div>
                  );
                })()}
              </>
            )}
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={savingPayment} className="px-4 py-2 bg-[#C5A46D] text-[#09251B] font-semibold disabled:opacity-50">
              {savingPayment ? 'Recording...' : 'Save Payment'}
            </button>
            <button type="button" onClick={() => setCreateOpen(false)} className="px-4 py-2 border border-[#E5E7EB]">Cancel</button>
          </div>
        </form>
      )}

      {createOpen && moduleKey === 'materials' && (
        <form onSubmit={handleCreateMaterial} className="bg-white border border-[#C5A46D] p-5 space-y-4 text-xs">
          <p className="font-semibold uppercase tracking-wider text-[#12372A]">Add Approved Material</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input required placeholder="Material Name *" value={materialForm.material_name} onChange={(e) => setMaterialForm((p) => ({ ...p, material_name: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <select value={materialForm.category} onChange={(e) => setMaterialForm((p) => ({ ...p, category: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
              <option>Cement</option>
              <option>Steel</option>
              <option>Sand</option>
              <option>Bricks / Blocks</option>
              <option>Electrical</option>
              <option>Plumbing</option>
              <option>Flooring</option>
              <option>Painting</option>
            </select>
            <input required placeholder="Approved Brand *" value={materialForm.approved_brand} onChange={(e) => setMaterialForm((p) => ({ ...p, approved_brand: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input placeholder="Specification (e.g. OPC 53 Grade)" value={materialForm.specification} onChange={(e) => setMaterialForm((p) => ({ ...p, specification: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2] sm:col-span-2" />
            <input placeholder="Unit (e.g. Bag, Ton, Sq. Ft.)" value={materialForm.unit} onChange={(e) => setMaterialForm((p) => ({ ...p, unit: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={savingMaterial} className="px-4 py-2 bg-[#C5A46D] text-[#09251B] font-semibold disabled:opacity-50">
              {savingMaterial ? 'Saving...' : 'Save Material'}
            </button>
            <button type="button" onClick={() => setCreateOpen(false)} className="px-4 py-2 border border-[#E5E7EB]">Cancel</button>
          </div>
        </form>
      )}

      {createOpen && moduleKey === 'claims' && (
        <form onSubmit={handleCreateClaim} className="bg-white border border-[#C5A46D] p-5 space-y-4 text-xs">
          <p className="font-semibold uppercase tracking-wider text-[#12372A]">Record Claim</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select value={claimForm.claim_type} onChange={(e) => setClaimForm((p) => ({ ...p, claim_type: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
              <option>10-Year Structural Warranty</option>
              <option>₹20,000 Monthly Delay Compensation</option>
            </select>
            <input required placeholder="Customer Name *" value={claimForm.customer_name} onChange={(e) => setClaimForm((p) => ({ ...p, customer_name: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input placeholder="Project Code" value={claimForm.project_code} onChange={(e) => setClaimForm((p) => ({ ...p, project_code: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input type="number" placeholder="Claim Amount (₹)" value={claimForm.amount} onChange={(e) => setClaimForm((p) => ({ ...p, amount: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
          </div>
          <textarea rows={2} placeholder="Description" value={claimForm.description} onChange={(e) => setClaimForm((p) => ({ ...p, description: e.target.value }))} className="w-full px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
          <div className="flex gap-2">
            <button type="submit" disabled={savingClaim} className="px-4 py-2 bg-[#C5A46D] text-[#09251B] font-semibold disabled:opacity-50">
              {savingClaim ? 'Saving...' : 'Save Claim'}
            </button>
            <button type="button" onClick={() => setCreateOpen(false)} className="px-4 py-2 border border-[#E5E7EB]">Cancel</button>
          </div>
        </form>
      )}

      {createOpen && moduleKey === 'website' && (
        <form onSubmit={handleUploadMarketing} className="bg-white border border-[#C5A46D] p-5 space-y-4 text-xs">
          <p className="font-semibold uppercase tracking-wider text-[#12372A]">Upload Marketing Material</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input required placeholder="Material Title *" value={marketingForm.title} onChange={(e) => setMarketingForm((p) => ({ ...p, title: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <select value={marketingForm.category} onChange={(e) => setMarketingForm((p) => ({ ...p, category: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
              <option>Company Brochures</option>
              <option>Social Media Posters</option>
              <option>Elevation Designs</option>
              <option>Brand Guidelines</option>
            </select>
            <select value={marketingForm.file_type} onChange={(e) => setMarketingForm((p) => ({ ...p, file_type: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
              <option>PDF</option>
              <option>Image</option>
            </select>
            <input required type="file" accept=".pdf,image/*" onChange={(e) => setMarketingForm((p) => ({ ...p, file: e.target.files?.[0] || null }))} className="px-3 py-1.5 border border-[#E5E7EB] bg-[#FAF8F2]" />
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={uploadingMarketing} className="px-4 py-2 bg-[#C5A46D] text-[#09251B] font-semibold disabled:opacity-50">
              {uploadingMarketing ? 'Uploading...' : 'Upload Material'}
            </button>
            <button type="button" onClick={() => setCreateOpen(false)} className="px-4 py-2 border border-[#E5E7EB]">Cancel</button>
          </div>
        </form>
      )}

      {createOpen && moduleKey === 'territories' && (
        <form onSubmit={handleCreateTerritory} className="bg-white border border-[#C5A46D] p-5 space-y-4 text-xs">
          <p className="font-semibold uppercase tracking-wider text-[#12372A]">New Territory</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input required placeholder="State *" value={newTerritory.state} onChange={(e) => setNewTerritory((p) => ({ ...p, state: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input required placeholder="District *" value={newTerritory.district} onChange={(e) => setNewTerritory((p) => ({ ...p, district: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input required placeholder="City *" value={newTerritory.city} onChange={(e) => setNewTerritory((p) => ({ ...p, city: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input required placeholder="Area Name *" value={newTerritory.area_name} onChange={(e) => setNewTerritory((p) => ({ ...p, area_name: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <input placeholder="Pincodes (comma separated)" value={newTerritory.pincodes} onChange={(e) => setNewTerritory((p) => ({ ...p, pincodes: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
            <select value={newTerritory.status} onChange={(e) => setNewTerritory((p) => ({ ...p, status: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
              <option value="Available">Available</option>
              <option value="Active">Active</option>
              <option value="Reserved">Reserved</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={savingTerritory} className="px-4 py-2 bg-[#C5A46D] text-[#09251B] font-semibold disabled:opacity-50">
              {savingTerritory ? 'Saving...' : 'Save Territory'}
            </button>
            <button type="button" onClick={() => setCreateOpen(false)} className="px-4 py-2 border border-[#E5E7EB]">Cancel</button>
          </div>
        </form>
      )}

      {loading ? (
        <TableSkeleton />
      ) : (
        <>
          {moduleKey === 'quotations' && (
            <div className="flex items-center gap-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#12372A]">
                Filter by Project:
              </label>
              <select
                value={projectFilter}
                onChange={(e) => setProjectFilter(e.target.value)}
                className="px-3 py-2 border border-[#E5E7EB] bg-white text-xs min-w-[240px]"
              >
                <option value="">All Projects</option>
                {[...new Map(rows.filter((r) => r.project_code).map((r) => [r.project_code, `${r.project_code} — ${r.project_name}`])).entries()].map(
                  ([code, label]) => (
                    <option key={code} value={code}>
                      {label}
                    </option>
                  )
                )}
              </select>
            </div>
          )}
          <DataTable
            title={cfg.title}
            columns={cfg.columns}
            data={moduleKey === 'quotations' && projectFilter ? rows.filter((r) => r.project_code === projectFilter) : rows}
          />
        </>
      )}

      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#C5A46D] max-w-2xl w-full p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#C5A46D]">{selectedApp.reference_id}</p>
                <h3 className="font-nav text-lg font-bold text-[#12372A]">Franchise Application Details</h3>
              </div>
              <button type="button" onClick={() => setSelectedApp(null)} className="text-xs px-3 py-1 border border-[#E5E7EB]">
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div><span className="text-[#64748B] block">Full Name</span><strong>{selectedApp.full_name}</strong></div>
              <div><span className="text-[#64748B] block">Mobile</span><strong>{selectedApp.mobile}</strong></div>
              <div><span className="text-[#64748B] block">Email</span><strong>{selectedApp.email}</strong></div>
              <div><span className="text-[#64748B] block">Occupation</span><strong>{selectedApp.occupation || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Preferred State</span><strong>{selectedApp.state || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Preferred District</span><strong>{selectedApp.district || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Preferred City</span><strong>{selectedApp.city || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Preferred Territory</span><strong>{selectedApp.territory || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Available Office Space</span><strong>{selectedApp.office_space || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Office Area Type</span><strong>{selectedApp.office_area_type || '-'}</strong></div>
              <div><span className="text-[#64748B] block">₹2,00,000 Fee Acknowledged</span><strong>{selectedApp.fee_acknowledged ? 'Yes' : 'No'}</strong></div>
              <div><span className="text-[#64748B] block">Status</span><strong className="capitalize">{selectedApp.status}</strong></div>
            </div>

            {selectedApp.status === 'pending_review' && (
              <div className="flex justify-end gap-2 pt-3 border-t border-[#E5E7EB]">
                <button
                  type="button"
                  disabled={actionLoadingId === selectedApp.id}
                  onClick={() => window.dispatchEvent(new CustomEvent('franchise-action', { detail: { id: selectedApp.id, status: 'rejected' } }))}
                  className="px-4 py-2 bg-[#DC2626] text-white text-xs font-semibold disabled:opacity-50"
                >
                  {actionLoadingId === selectedApp.id ? 'Rejecting...' : 'Reject'}
                </button>
                <button
                  type="button"
                  disabled={actionLoadingId === selectedApp.id}
                  onClick={() => window.dispatchEvent(new CustomEvent('franchise-action', { detail: { id: selectedApp.id, status: 'approved' } }))}
                  className="px-4 py-2 bg-[#15803D] text-white text-xs font-semibold disabled:opacity-50"
                >
                  {actionLoadingId === selectedApp.id ? 'Approving & Sending Email...' : 'Approve & Send Login Email'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {editingProject && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setSavingProject(true);
              try {
                const token = localStorage.getItem('ultima_token');
                const fd = new FormData();
                fd.append('project_name', editingProject.project_name || '');
                fd.append('customer_name', editingProject.customer_name || '');
                fd.append('location', editingProject.location || '');
                fd.append('built_up_area', editingProject.built_up_area || '');
                fd.append('floors', editingProject.floors || '');
                fd.append('progress_percent', String(editingProject.progress_percent ?? 0));
                fd.append('status', editingProject.status || 'Upcoming');
                fd.append('publication_status', editingProject.publication_status || 'Published');
                if (editingProject.newImage) fd.append('image', editingProject.newImage);

                const res = await fetch(`${API_BASE}/admin/projects/${editingProject.id}`, {
                  method: 'PATCH',
                  headers: { Authorization: `Bearer ${token}` },
                  body: fd,
                });
                if (res.ok) {
                  setEditingProject(null);
                  fetchRows();
                }
              } finally {
                setSavingProject(false);
              }
            }}
            className="bg-white border border-[#C5A46D] max-w-xl w-full p-6 space-y-4 shadow-xl text-xs"
          >
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#C5A46D]">{editingProject.project_code}</p>
                <h3 className="font-nav text-lg font-bold text-[#12372A]">Edit Project</h3>
              </div>
              <button type="button" onClick={() => setEditingProject(null)} className="px-3 py-1 border border-[#E5E7EB]">
                Close
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input required placeholder="Project Name *" value={editingProject.project_name || ''} onChange={(e) => setEditingProject((p) => ({ ...p, project_name: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input placeholder="Customer Name" value={editingProject.customer_name || ''} onChange={(e) => setEditingProject((p) => ({ ...p, customer_name: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input required placeholder="Location *" value={editingProject.location || ''} onChange={(e) => setEditingProject((p) => ({ ...p, location: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input placeholder="Built-Up Area" value={editingProject.built_up_area || ''} onChange={(e) => setEditingProject((p) => ({ ...p, built_up_area: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input placeholder="Floors" value={editingProject.floors || ''} onChange={(e) => setEditingProject((p) => ({ ...p, floors: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input type="number" min="0" max="100" placeholder="Progress (%)" value={editingProject.progress_percent ?? 0} onChange={(e) => setEditingProject((p) => ({ ...p, progress_percent: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <select value={editingProject.status || 'Upcoming'} onChange={(e) => setEditingProject((p) => ({ ...p, status: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
                <option>Upcoming</option>
                <option>Assigned</option>
                <option>In Progress</option>
                <option>On Hold</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>
              <select value={editingProject.publication_status || 'Published'} onChange={(e) => setEditingProject((p) => ({ ...p, publication_status: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
                <option>Draft</option>
                <option>Published</option>
                <option>Assigned</option>
                <option>Archived</option>
              </select>
              <div className="sm:col-span-2">
                <label className="block font-semibold uppercase text-[#64748B] mb-1">Cover Image (Optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setEditingProject((p) => ({ ...p, newImage: e.target.files?.[0] || null }))}
                  className="w-full px-3 py-1.5 border border-[#E5E7EB] bg-[#FAF8F2]"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-[#E5E7EB]">
              <button type="button" onClick={() => setEditingProject(null)} className="px-4 py-2 border border-[#E5E7EB]">Cancel</button>
              <button type="submit" disabled={savingProject} className="px-5 py-2 bg-[#C5A46D] text-[#09251B] font-semibold disabled:opacity-50">
                {savingProject ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#C5A46D] max-w-2xl w-full p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#C5A46D]">{selectedLead.reference_id}</p>
                <h3 className="font-nav text-lg font-bold text-[#12372A]">Customer Enquiry Details</h3>
              </div>
              <button type="button" onClick={() => setSelectedLead(null)} className="text-xs px-3 py-1 border border-[#E5E7EB]">
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div><span className="text-[#64748B] block">Full Name</span><strong>{selectedLead.full_name}</strong></div>
              <div><span className="text-[#64748B] block">Mobile</span><strong>{selectedLead.mobile}</strong></div>
              <div><span className="text-[#64748B] block">Email</span><strong>{selectedLead.email}</strong></div>
              <div><span className="text-[#64748B] block">Preferred Contact</span><strong>{selectedLead.contact_method || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Property Type</span><strong>{selectedLead.property_type || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Construction Location</span><strong>{selectedLead.location || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Plot Area</span><strong>{selectedLead.plot_area || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Built-Up Area</span><strong>{selectedLead.built_up_area || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Floors</span><strong>{selectedLead.floors || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Preferred Package</span><strong>{selectedLead.package_name || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Architectural Style</span><strong>{selectedLead.architectural_style || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Lead Source / Status</span><strong>{selectedLead.lead_source} • {selectedLead.status}</strong></div>
            </div>

            {selectedLead.notes && (
              <div className="text-xs p-3 bg-[#FAF8F2] border border-[#E5E7EB]">
                <span className="text-[#64748B] block mb-1">Additional Requirements</span>
                <p>{selectedLead.notes}</p>
              </div>
            )}

            <div className="pt-4 border-t border-[#E5E7EB] space-y-3 text-xs">
              <p className="font-semibold uppercase tracking-wider text-[#12372A]">
                Assign to Franchise &amp; Create Project
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={assignFranchiseId}
                  onChange={(e) => setAssignFranchiseId(e.target.value)}
                  className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]"
                >
                  <option value="">Select Franchise Partner</option>
                  {franchisesList.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.partner_name} ({f.franchise_code})
                    </option>
                  ))}
                </select>
                <input
                  value={assignProjectName}
                  onChange={(e) => setAssignProjectName(e.target.value)}
                  placeholder="Project Name"
                  className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]"
                />
              </div>
              <button
                type="button"
                disabled={convertingLead || !assignFranchiseId}
                onClick={async () => {
                  setConvertingLead(true);
                  try {
                    const token = localStorage.getItem('ultima_token');
                    const res = await fetch(`${API_BASE}/admin/leads/${selectedLead.id}/convert`, {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                      },
                      body: JSON.stringify({
                        franchise_id: Number(assignFranchiseId),
                        project_name: assignProjectName,
                        publish_to_builders: true,
                      }),
                    });
                    if (res.ok) {
                      setSelectedLead(null);
                      fetchRows();
                    }
                  } finally {
                    setConvertingLead(false);
                  }
                }}
                className="px-4 py-2.5 bg-[#15803D] text-white font-semibold disabled:opacity-50"
              >
                {convertingLead ? 'Assigning & Creating Project...' : 'Assign to Franchise & Publish Project'}
              </button>
            </div>
          </div>
        </div>
      )}

      {editingProject && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setSavingProject(true);
              try {
                const token = localStorage.getItem('ultima_token');
                const fd = new FormData();
                fd.append('project_name', editingProject.project_name || '');
                fd.append('customer_name', editingProject.customer_name || '');
                fd.append('location', editingProject.location || '');
                fd.append('built_up_area', editingProject.built_up_area || '');
                fd.append('floors', editingProject.floors || '');
                fd.append('progress_percent', String(editingProject.progress_percent ?? 0));
                fd.append('status', editingProject.status || 'Upcoming');
                fd.append('publication_status', editingProject.publication_status || 'Published');
                if (editingProject.newImage) fd.append('image', editingProject.newImage);

                const res = await fetch(`${API_BASE}/admin/projects/${editingProject.id}`, {
                  method: 'PATCH',
                  headers: { Authorization: `Bearer ${token}` },
                  body: fd,
                });
                if (res.ok) {
                  setEditingProject(null);
                  fetchRows();
                }
              } finally {
                setSavingProject(false);
              }
            }}
            className="bg-white border border-[#C5A46D] max-w-xl w-full p-6 space-y-4 shadow-xl text-xs"
          >
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#C5A46D]">{editingProject.project_code}</p>
                <h3 className="font-nav text-lg font-bold text-[#12372A]">Edit Project</h3>
              </div>
              <button type="button" onClick={() => setEditingProject(null)} className="px-3 py-1 border border-[#E5E7EB]">
                Close
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input required placeholder="Project Name *" value={editingProject.project_name || ''} onChange={(e) => setEditingProject((p) => ({ ...p, project_name: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input placeholder="Customer Name" value={editingProject.customer_name || ''} onChange={(e) => setEditingProject((p) => ({ ...p, customer_name: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input required placeholder="Location *" value={editingProject.location || ''} onChange={(e) => setEditingProject((p) => ({ ...p, location: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input placeholder="Built-Up Area" value={editingProject.built_up_area || ''} onChange={(e) => setEditingProject((p) => ({ ...p, built_up_area: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input placeholder="Floors" value={editingProject.floors || ''} onChange={(e) => setEditingProject((p) => ({ ...p, floors: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input type="number" min="0" max="100" placeholder="Progress (%)" value={editingProject.progress_percent ?? 0} onChange={(e) => setEditingProject((p) => ({ ...p, progress_percent: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <select value={editingProject.status || 'Upcoming'} onChange={(e) => setEditingProject((p) => ({ ...p, status: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
                <option>Upcoming</option>
                <option>Assigned</option>
                <option>In Progress</option>
                <option>On Hold</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>
              <select value={editingProject.publication_status || 'Published'} onChange={(e) => setEditingProject((p) => ({ ...p, publication_status: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
                <option>Draft</option>
                <option>Published</option>
                <option>Assigned</option>
                <option>Archived</option>
              </select>
              <div className="sm:col-span-2">
                <label className="block font-semibold uppercase text-[#64748B] mb-1">Cover Image (Optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setEditingProject((p) => ({ ...p, newImage: e.target.files?.[0] || null }))}
                  className="w-full px-3 py-1.5 border border-[#E5E7EB] bg-[#FAF8F2]"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-[#E5E7EB]">
              <button type="button" onClick={() => setEditingProject(null)} className="px-4 py-2 border border-[#E5E7EB]">Cancel</button>
              <button type="submit" disabled={savingProject} className="px-5 py-2 bg-[#C5A46D] text-[#09251B] font-semibold disabled:opacity-50">
                {savingProject ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {selectedBuilder && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#C5A46D] max-w-2xl w-full p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#C5A46D]">{selectedBuilder.reference_id}</p>
                <h3 className="font-nav text-lg font-bold text-[#12372A]">Builder Registration Details</h3>
              </div>
              <button type="button" onClick={() => setSelectedBuilder(null)} className="text-xs px-3 py-1 border border-[#E5E7EB]">
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div><span className="text-[#64748B] block">Company Name</span><strong>{selectedBuilder.company_name}</strong></div>
              <div><span className="text-[#64748B] block">Contact Person</span><strong>{selectedBuilder.full_name}</strong></div>
              <div><span className="text-[#64748B] block">Phone</span><strong>{selectedBuilder.phone}</strong></div>
              <div><span className="text-[#64748B] block">Email</span><strong>{selectedBuilder.email}</strong></div>
              <div><span className="text-[#64748B] block">Operating City</span><strong>{selectedBuilder.city || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Operating State</span><strong>{selectedBuilder.state || '-'}</strong></div>
              <div><span className="text-[#64748B] block">₹1,00,000 Deposit Acknowledged</span><strong>{selectedBuilder.deposit_acknowledged ? 'Yes' : 'No'}</strong></div>
              <div><span className="text-[#64748B] block">Status</span><strong className="capitalize">{selectedBuilder.status}</strong></div>
            </div>

            <div className="text-xs">
              <span className="text-[#64748B] block mb-2">Portfolio / Licences</span>
              {Array.isArray(selectedBuilder.portfolio_urls) && selectedBuilder.portfolio_urls.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {selectedBuilder.portfolio_urls.map((url, idx) => (
                    <a key={idx} href={url} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-[#FAF8F2] border border-[#C5A46D] text-[#12372A] underline">
                      Document {idx + 1}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-[#64748B]">No documents uploaded.</p>
              )}
            </div>

            {selectedBuilder.status === 'pending_verification' && (
              <div className="flex justify-end gap-2 pt-3 border-t border-[#E5E7EB]">
                <button
                  type="button"
                  disabled={actionLoadingId === selectedBuilder.id}
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent('builder-action', { detail: { id: selectedBuilder.id, status: 'rejected' } }));
                    setSelectedBuilder(null);
                  }}
                  className="px-4 py-2 bg-[#DC2626] text-white text-xs font-semibold disabled:opacity-50"
                >
                  Reject
                </button>
                <button
                  type="button"
                  disabled={actionLoadingId === selectedBuilder.id}
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent('builder-action', { detail: { id: selectedBuilder.id, status: 'approved' } }));
                    setSelectedBuilder(null);
                  }}
                  className="px-4 py-2 bg-[#15803D] text-white text-xs font-semibold disabled:opacity-50"
                >
                  Approve &amp; Send Login Email
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {editingProject && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setSavingProject(true);
              try {
                const token = localStorage.getItem('ultima_token');
                const fd = new FormData();
                fd.append('project_name', editingProject.project_name || '');
                fd.append('customer_name', editingProject.customer_name || '');
                fd.append('location', editingProject.location || '');
                fd.append('built_up_area', editingProject.built_up_area || '');
                fd.append('floors', editingProject.floors || '');
                fd.append('progress_percent', String(editingProject.progress_percent ?? 0));
                fd.append('status', editingProject.status || 'Upcoming');
                fd.append('publication_status', editingProject.publication_status || 'Published');
                if (editingProject.newImage) fd.append('image', editingProject.newImage);

                const res = await fetch(`${API_BASE}/admin/projects/${editingProject.id}`, {
                  method: 'PATCH',
                  headers: { Authorization: `Bearer ${token}` },
                  body: fd,
                });
                if (res.ok) {
                  setEditingProject(null);
                  fetchRows();
                }
              } finally {
                setSavingProject(false);
              }
            }}
            className="bg-white border border-[#C5A46D] max-w-xl w-full p-6 space-y-4 shadow-xl text-xs"
          >
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#C5A46D]">{editingProject.project_code}</p>
                <h3 className="font-nav text-lg font-bold text-[#12372A]">Edit Project</h3>
              </div>
              <button type="button" onClick={() => setEditingProject(null)} className="px-3 py-1 border border-[#E5E7EB]">
                Close
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input required placeholder="Project Name *" value={editingProject.project_name || ''} onChange={(e) => setEditingProject((p) => ({ ...p, project_name: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input placeholder="Customer Name" value={editingProject.customer_name || ''} onChange={(e) => setEditingProject((p) => ({ ...p, customer_name: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input required placeholder="Location *" value={editingProject.location || ''} onChange={(e) => setEditingProject((p) => ({ ...p, location: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input placeholder="Built-Up Area" value={editingProject.built_up_area || ''} onChange={(e) => setEditingProject((p) => ({ ...p, built_up_area: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input placeholder="Floors" value={editingProject.floors || ''} onChange={(e) => setEditingProject((p) => ({ ...p, floors: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input type="number" min="0" max="100" placeholder="Progress (%)" value={editingProject.progress_percent ?? 0} onChange={(e) => setEditingProject((p) => ({ ...p, progress_percent: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <select value={editingProject.status || 'Upcoming'} onChange={(e) => setEditingProject((p) => ({ ...p, status: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
                <option>Upcoming</option>
                <option>Assigned</option>
                <option>In Progress</option>
                <option>On Hold</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>
              <select value={editingProject.publication_status || 'Published'} onChange={(e) => setEditingProject((p) => ({ ...p, publication_status: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
                <option>Draft</option>
                <option>Published</option>
                <option>Assigned</option>
                <option>Archived</option>
              </select>
              <div className="sm:col-span-2">
                <label className="block font-semibold uppercase text-[#64748B] mb-1">Cover Image (Optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setEditingProject((p) => ({ ...p, newImage: e.target.files?.[0] || null }))}
                  className="w-full px-3 py-1.5 border border-[#E5E7EB] bg-[#FAF8F2]"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-[#E5E7EB]">
              <button type="button" onClick={() => setEditingProject(null)} className="px-4 py-2 border border-[#E5E7EB]">Cancel</button>
              <button type="submit" disabled={savingProject} className="px-5 py-2 bg-[#C5A46D] text-[#09251B] font-semibold disabled:opacity-50">
                {savingProject ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#C5A46D] max-w-2xl w-full p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#C5A46D]">{selectedLead.reference_id}</p>
                <h3 className="font-nav text-lg font-bold text-[#12372A]">Customer Enquiry Details</h3>
              </div>
              <button type="button" onClick={() => setSelectedLead(null)} className="text-xs px-3 py-1 border border-[#E5E7EB]">
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div><span className="text-[#64748B] block">Full Name</span><strong>{selectedLead.full_name}</strong></div>
              <div><span className="text-[#64748B] block">Mobile</span><strong>{selectedLead.mobile}</strong></div>
              <div><span className="text-[#64748B] block">Email</span><strong>{selectedLead.email}</strong></div>
              <div><span className="text-[#64748B] block">Preferred Contact</span><strong>{selectedLead.contact_method || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Property Type</span><strong>{selectedLead.property_type || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Construction Location</span><strong>{selectedLead.location || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Plot Area</span><strong>{selectedLead.plot_area || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Built-Up Area</span><strong>{selectedLead.built_up_area || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Floors</span><strong>{selectedLead.floors || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Preferred Package</span><strong>{selectedLead.package_name || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Architectural Style</span><strong>{selectedLead.architectural_style || '-'}</strong></div>
              <div><span className="text-[#64748B] block">Lead Source / Status</span><strong>{selectedLead.lead_source} • {selectedLead.status}</strong></div>
            </div>

            {selectedLead.notes && (
              <div className="text-xs p-3 bg-[#FAF8F2] border border-[#E5E7EB]">
                <span className="text-[#64748B] block mb-1">Additional Requirements</span>
                <p>{selectedLead.notes}</p>
              </div>
            )}

            <div className="pt-4 border-t border-[#E5E7EB] space-y-3 text-xs">
              <p className="font-semibold uppercase tracking-wider text-[#12372A]">
                Assign to Franchise &amp; Create Project
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={assignFranchiseId}
                  onChange={(e) => setAssignFranchiseId(e.target.value)}
                  className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]"
                >
                  <option value="">Select Franchise Partner</option>
                  {franchisesList.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.partner_name} ({f.franchise_code})
                    </option>
                  ))}
                </select>
                <input
                  value={assignProjectName}
                  onChange={(e) => setAssignProjectName(e.target.value)}
                  placeholder="Project Name"
                  className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]"
                />
              </div>
              <button
                type="button"
                disabled={convertingLead || !assignFranchiseId}
                onClick={async () => {
                  setConvertingLead(true);
                  try {
                    const token = localStorage.getItem('ultima_token');
                    const res = await fetch(`${API_BASE}/admin/leads/${selectedLead.id}/convert`, {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                      },
                      body: JSON.stringify({
                        franchise_id: Number(assignFranchiseId),
                        project_name: assignProjectName,
                        publish_to_builders: true,
                      }),
                    });
                    if (res.ok) {
                      setSelectedLead(null);
                      fetchRows();
                    }
                  } finally {
                    setConvertingLead(false);
                  }
                }}
                className="px-4 py-2.5 bg-[#15803D] text-white font-semibold disabled:opacity-50"
              >
                {convertingLead ? 'Assigning & Creating Project...' : 'Assign to Franchise & Publish Project'}
              </button>
            </div>
          </div>
        </div>
      )}

      {editingProject && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setSavingProject(true);
              try {
                const token = localStorage.getItem('ultima_token');
                const fd = new FormData();
                fd.append('project_name', editingProject.project_name || '');
                fd.append('customer_name', editingProject.customer_name || '');
                fd.append('location', editingProject.location || '');
                fd.append('built_up_area', editingProject.built_up_area || '');
                fd.append('floors', editingProject.floors || '');
                fd.append('progress_percent', String(editingProject.progress_percent ?? 0));
                fd.append('status', editingProject.status || 'Upcoming');
                fd.append('publication_status', editingProject.publication_status || 'Published');
                if (editingProject.newImage) fd.append('image', editingProject.newImage);

                const res = await fetch(`${API_BASE}/admin/projects/${editingProject.id}`, {
                  method: 'PATCH',
                  headers: { Authorization: `Bearer ${token}` },
                  body: fd,
                });
                if (res.ok) {
                  setEditingProject(null);
                  fetchRows();
                }
              } finally {
                setSavingProject(false);
              }
            }}
            className="bg-white border border-[#C5A46D] max-w-xl w-full p-6 space-y-4 shadow-xl text-xs"
          >
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#C5A46D]">{editingProject.project_code}</p>
                <h3 className="font-nav text-lg font-bold text-[#12372A]">Edit Project</h3>
              </div>
              <button type="button" onClick={() => setEditingProject(null)} className="px-3 py-1 border border-[#E5E7EB]">
                Close
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input required placeholder="Project Name *" value={editingProject.project_name || ''} onChange={(e) => setEditingProject((p) => ({ ...p, project_name: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input placeholder="Customer Name" value={editingProject.customer_name || ''} onChange={(e) => setEditingProject((p) => ({ ...p, customer_name: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input required placeholder="Location *" value={editingProject.location || ''} onChange={(e) => setEditingProject((p) => ({ ...p, location: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input placeholder="Built-Up Area" value={editingProject.built_up_area || ''} onChange={(e) => setEditingProject((p) => ({ ...p, built_up_area: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input placeholder="Floors" value={editingProject.floors || ''} onChange={(e) => setEditingProject((p) => ({ ...p, floors: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <input type="number" min="0" max="100" placeholder="Progress (%)" value={editingProject.progress_percent ?? 0} onChange={(e) => setEditingProject((p) => ({ ...p, progress_percent: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]" />
              <select value={editingProject.status || 'Upcoming'} onChange={(e) => setEditingProject((p) => ({ ...p, status: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
                <option>Upcoming</option>
                <option>Assigned</option>
                <option>In Progress</option>
                <option>On Hold</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>
              <select value={editingProject.publication_status || 'Published'} onChange={(e) => setEditingProject((p) => ({ ...p, publication_status: e.target.value }))} className="px-3 py-2 border border-[#E5E7EB] bg-[#FAF8F2]">
                <option>Draft</option>
                <option>Published</option>
                <option>Assigned</option>
                <option>Archived</option>
              </select>
              <div className="sm:col-span-2">
                <label className="block font-semibold uppercase text-[#64748B] mb-1">Cover Image (Optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setEditingProject((p) => ({ ...p, newImage: e.target.files?.[0] || null }))}
                  className="w-full px-3 py-1.5 border border-[#E5E7EB] bg-[#FAF8F2]"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-[#E5E7EB]">
              <button type="button" onClick={() => setEditingProject(null)} className="px-4 py-2 border border-[#E5E7EB]">Cancel</button>
              <button type="submit" disabled={savingProject} className="px-5 py-2 bg-[#C5A46D] text-[#09251B] font-semibold disabled:opacity-50">
                {savingProject ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
