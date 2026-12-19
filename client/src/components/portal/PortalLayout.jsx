import { useState, Suspense } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Bell, LogOut, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { format } from 'date-fns';
import logo from '../../assets/logo.png';
import { DashboardSkeleton } from './Skeleton';
import { useRealtimeQuery } from '../../hooks/useRealtimeQuery';

export default function PortalLayout({ panelName, navItems, user }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutModal, setLogoutModal] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const notifPath =
    user?.role === 'admin'
      ? '/admin/notifications'
      : user?.role === 'builder'
      ? '/builder/notifications'
      : '/franchise/notifications';

  const notifEndpoint =
    user?.role === 'admin'
      ? '/admin/notifications'
      : user?.role === 'builder'
      ? '/builder/notifications'
      : '/franchise/notifications';

  const { data: notifRows } = useRealtimeQuery(notifEndpoint, {
    enabled: Boolean(user?.role),
    role: user?.role,
  });

  const unreadList = Array.isArray(notifRows) ? notifRows.filter((n) => !n.is_read) : [];
  const unreadCount = unreadList.length;
  const latestNotification = unreadList[0] || null;

  const handleLogout = () => {
    localStorage.removeItem('ultima_token');
    localStorage.removeItem('ultima_user');
    navigate(user?.role === 'admin' ? '/admin/login' : user?.role === 'builder' ? '/builder/login' : '/franchise/login');
  };

  return (
    <div className="min-h-screen flex bg-[#F7F7F9] text-[#252A28] font-ui">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col bg-[#111133] text-[#F7F7F9] border-r border-[#C9A66B]/20 transition-all duration-300 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-white/10">
          {!collapsed && (
            <Link to="/" className="flex items-center gap-2.5">
              <img src={logo} alt="ULTIMA" className="h-8 w-auto" />
              <span className="font-nav text-[11px] uppercase tracking-[0.2em] text-[#C9A66B]">
                {panelName}
              </span>
            </Link>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="p-1.5 hover:bg-white/10 rounded"
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex-1 py-4 px-2.5 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                title={collapsed ? item.label : undefined}
                className={`flex items-center gap-3 px-3 py-2.5 rounded text-xs font-nav transition-colors ${
                  active
                    ? 'bg-[#050522] text-[#C9A66B] border-l-2 border-[#C9A66B]'
                    : 'text-[#E8E0D2]/85 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10">
          <button
            type="button"
            onClick={() => setLogoutModal(true)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs font-nav text-[#E8E0D2] hover:bg-white/10"
          >
            <LogOut className="w-4 h-4 text-[#C9A66B] shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 bg-[#111133] text-[#F7F7F9] flex flex-col h-full">
            <div className="h-16 px-4 flex items-center justify-between border-b border-white/10">
              <span className="font-nav text-xs uppercase tracking-widest text-[#C9A66B]">{panelName}</span>
              <button type="button" onClick={() => setMobileOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded text-xs font-nav text-[#E8E0D2] hover:bg-white/10"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#E5E7EB] px-4 md:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 text-[#111133]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 bg-[#F7F7F9] border border-[#E5E7EB] px-3 py-1.5 rounded text-xs text-[#64748B] w-64">
              <Search className="w-3.5 h-3.5" />
              <input
                type="text"
                placeholder="Search authorized records..."
                className="bg-transparent focus:outline-none w-full text-[#252A28]"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="hidden md:inline text-[#64748B]">
              {format(new Date(), 'dd MMM yyyy')}
            </span>
            <Link
              to={notifPath}
              className="p-2 hover:bg-[#F7F7F9] rounded relative"
            >
              <Bell className="w-4 h-4 text-[#111133]" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#C9A66B] text-[#050522] text-[10px] font-bold flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </Link>
            <div className="flex items-center gap-2 pl-3 border-l border-[#E5E7EB]">
              <div className="w-8 h-8 rounded-full bg-[#111133] text-[#C9A66B] flex items-center justify-center font-semibold text-xs">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="hidden sm:block">
                <p className="font-semibold text-[#111133] leading-none">{user?.name}</p>
                <p className="text-[10px] text-[#64748B] uppercase mt-0.5">{user?.role}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-x-hidden">
          {unreadCount > 0 && latestNotification && !location.pathname.endsWith('/notifications') && (
            <div className="mb-5 px-4 py-2.5 bg-[#111133] text-[#F7F7F9] border-l-4 border-[#C9A66B] flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <Bell className="w-3.5 h-3.5 text-[#C9A66B] shrink-0" />
                <span className="truncate">
                  <strong className="text-[#C9A66B]">{latestNotification.title}:</strong> {latestNotification.message}
                </span>
              </div>
              <Link to={notifPath} className="text-[#C9A66B] font-semibold underline shrink-0">
                View ({unreadCount})
              </Link>
            </div>
          )}
          <Suspense fallback={<DashboardSkeleton />}>
            <Outlet />
          </Suspense>
        </main>
      </div>

      {/* Logout Confirmation Modal */}
      {logoutModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E5E7EB] max-w-sm w-full p-6 space-y-4 shadow-xl">
            <h3 className="font-nav text-lg font-semibold text-[#111133]">
              Are you sure you want to log out?
            </h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              You can securely access your ULTIMA BUILDERS account again by logging in.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setLogoutModal(false)}
                className="px-4 py-2 border border-[#E5E7EB] text-xs font-semibold text-[#252A28]"
              >
                Stay Logged In
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2 bg-[#111133] text-[#F7F7F9] text-xs font-semibold"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
