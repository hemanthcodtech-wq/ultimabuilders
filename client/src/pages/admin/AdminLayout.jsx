import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, Building2, MapPin, Hammer, FolderKanban,
  FileText, ClipboardCheck, IndianRupee, CreditCard, ShieldAlert,
  BarChart3, Globe, Bell, Settings, Package, Layers,
} from 'lucide-react';
import PortalLayout from '../../components/portal/PortalLayout';

const ADMIN_NAV = [
  { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Customers & Leads', to: '/admin/leads', icon: Users },
  { label: 'Franchises', to: '/admin/franchises', icon: Building2 },
  { label: 'Territories', to: '/admin/territories', icon: MapPin },
  { label: 'Builders', to: '/admin/builders', icon: Hammer },
  { label: 'Projects', to: '/admin/projects', icon: FolderKanban },
  { label: 'Elevations', to: '/admin/elevations', icon: Layers },
  { label: 'Quotations', to: '/admin/quotations', icon: FileText },
  { label: 'Quality Inspections', to: '/admin/inspections', icon: ClipboardCheck },
  { label: 'Materials', to: '/admin/materials', icon: Package },
  { label: 'Commissions', to: '/admin/commissions', icon: IndianRupee },
  { label: 'Payments & Deposits', to: '/admin/payments', icon: CreditCard },
  { label: 'Warranty & Claims', to: '/admin/claims', icon: ShieldAlert },
  { label: 'Revenue & Reports', to: '/admin/reports', icon: BarChart3 },
  { label: 'Website Management', to: '/admin/website', icon: Globe },
  { label: 'Notifications', to: '/admin/notifications', icon: Bell },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('ultima_token');
    const saved = localStorage.getItem('ultima_user');
    if (!token || !saved) {
      navigate('/admin/login');
      return;
    }
    const parsed = JSON.parse(saved);
    if (parsed.role !== 'admin') {
      navigate('/admin/login');
      return;
    }
    setUser(parsed);
  }, [navigate]);

  if (!user) return null;
  return <PortalLayout panelName="Admin Panel" navItems={ADMIN_NAV} user={user} />;
}
