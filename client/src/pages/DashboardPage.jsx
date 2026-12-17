import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('ultima_token');
    const saved = localStorage.getItem('ultima_user');
    if (!token || !saved) {
      navigate('/admin/login', { replace: true });
      return;
    }
    try {
      const user = JSON.parse(saved);
      if (user.role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else if (user.role === 'franchise') {
        navigate('/franchise/dashboard', { replace: true });
      } else {
        navigate('/admin/login', { replace: true });
      }
    } catch {
      navigate('/admin/login', { replace: true });
    }
  }, [navigate]);

  return null;
}
