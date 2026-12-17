import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, MapPin, Users, UserPlus, FolderKanban, Hammer,
  FileText, IndianRupee, CreditCard, BarChart3, Package, Bell,
  UserCheck, LifeBuoy,
} from 'lucide-react';
import PortalLayout from '../../components/portal/PortalLayout';

const FRANCHISE_NAV = [
  { label: 'Dashboard', to: '/franchise/dashboard', icon: LayoutDashboard },
  { label: 'My Territory', to: '/franchise/territory', icon: MapPin },
  { label: 'Customer Leads', to: '/franchise/leads', icon: Users },
  { label: 'Add Customer', to: '/franchise/customers/add', icon: UserPlus },
  { label: 'My Projects', to: '/franchise/projects', icon: FolderKanban },
  { label: 'Assigned Builders', to: '/franchise/builders', icon: Hammer },
  { label: 'Quotations', to: '/franchise/quotations', icon: FileText },
  { label: 'My Commissions', to: '/franchise/commissions', icon: IndianRupee },
  { label: 'Payment History', to: '/franchise/payments', icon: CreditCard },
  { label: 'Business Reports', to: '/franchise/reports', icon: BarChart3 },
  { label: 'Materials', to: '/franchise/materials', icon: Package },
  { label: 'Notifications', to: '/franchise/notifications', icon: Bell },
  { label: 'Profile & Agreement', to: '/franchise/profile', icon: UserCheck },
  { label: 'Support', to: '/franchise/support', icon: LifeBuoy },
];

export default function FranchiseLayout() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('ultima_token');
    const saved = localStorage.getItem('ultima_user');
    if (!token || !saved) {
      navigate('/franchise/login');
      return;
    }
    const parsed = JSON.parse(saved);
    if (parsed.role !== 'franchise') {
      navigate('/franchise/login');
      return;
    }
    setUser(parsed);
  }, [navigate]);

  if (!user) return null;
  return <PortalLayout panelName="Franchise Panel" navItems={FRANCHISE_NAV} user={user} />;
}
