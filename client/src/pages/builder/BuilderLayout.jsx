import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Building2, FolderKanban, FileText, Bell, UserCheck, Package,
} from 'lucide-react';
import PortalLayout from '../../components/portal/PortalLayout';

const BUILDER_NAV = [
  { label: 'Dashboard', to: '/builder/dashboard', icon: LayoutDashboard },
  { label: 'Available Projects', to: '/builder/available-projects', icon: Building2 },
  { label: 'Assigned Projects', to: '/builder/assigned-projects', icon: FolderKanban },
  { label: 'My Quotations', to: '/builder/quotations', icon: FileText },
  { label: 'Materials', to: '/builder/materials', icon: Package },
  { label: 'Notifications', to: '/builder/notifications', icon: Bell },
  { label: 'My Profile', to: '/builder/profile', icon: UserCheck },
];

export default function BuilderLayout() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('ultima_token');
    const saved = localStorage.getItem('ultima_user');
    if (!token || !saved) {
      navigate('/builder/login');
      return;
    }
    const parsed = JSON.parse(saved);
    if (parsed.role !== 'builder') {
      navigate('/builder/login');
      return;
    }
    setUser(parsed);
  }, [navigate]);

  if (!user) return null;
  return <PortalLayout panelName="Builder Panel" navItems={BUILDER_NAV} user={user} />;
}
