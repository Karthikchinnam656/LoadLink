import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Bell, LogOut, Menu, ShieldCheck, Truck, UserCheck, X, Store } from 'lucide-react';
import LoadLinkLogo from './LoadLinkLogo';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!user) {
      setNotifications([]);
      return;
    }
    api
      .get('/misc/notifications')
      .then((res) => setNotifications(res.data.notifications || []))
      .catch(() => {});
  }, [user]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markRead = async (n) => {
    if (!n.isRead) {
      await api.patch(`/misc/notifications/${n._id}/read`).catch(() => {});
      setNotifications((prev) => prev.map((x) => (x._id === n._id ? { ...x, isRead: true } : x)));
    }
    setNotifOpen(false);
    if (n.link) navigate(n.link);
  };

  const dashboardPath =
    user?.role === 'truck_owner'
      ? '/owner/dashboard'
      : user?.role === 'shopkeeper'
      ? '/shopkeeper/dashboard'
      : '/admin/dashboard';

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'How It Works', to: '/how-it-works' },
    { label: 'Find Trucks', to: '/find-trucks' },
    { label: 'For Truck Owners', to: '/register/truck-owner' },
    { label: 'For Shopkeepers', to: '/register/shopkeeper' },
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="shrink-0">
            <LoadLinkLogo size="md" />
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-skybrand-light text-navy'
                      : 'text-slate-600 hover:text-navy hover:bg-slate-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-sm font-bold text-navy border border-navy/20 hover:bg-skybrand-light transition"
                >
                  Login
                </Link>
                <Link
                  to="/register/truck-owner"
                  className="px-4 py-2 rounded-xl text-sm font-bold bg-cargo text-white hover:bg-cargo-dark shadow-sm transition"
                >
                  Register
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-2 relative">
                <button
                  onClick={() => setNotifOpen((o) => !o)}
                  className="relative p-2 rounded-xl bg-slate-100 hover:bg-skybrand-light text-navy transition"
                  aria-label="Notifications"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-cargo text-white text-[10px] font-bold flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Notifications
                      </span>
                      <button
                        onClick={() => setNotifOpen(false)}
                        className="text-xs text-skybrand font-semibold"
                      >
                        Close
                      </button>
                    </div>
                    <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 mt-1">
                      {notifications.length === 0 ? (
                        <p className="text-xs text-slate-500 py-4 text-center">No notifications yet.</p>
                      ) : (
                        notifications.map((n) => (
                          <button
                            key={n._id}
                            onClick={() => markRead(n)}
                            className={`w-full text-left py-2.5 px-2 rounded-lg hover:bg-skybrand-light transition ${
                              n.isRead ? 'opacity-70' : 'bg-skybrand-light/40'
                            }`}
                          >
                            <p className="text-xs font-bold text-navy">{n.title}</p>
                            <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{n.message}</p>
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                )}

                <Link
                  to={dashboardPath}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-navy text-white text-sm font-bold hover:bg-navy-light transition"
                >
                  {user.role === 'truck_owner' && <Truck className="w-4 h-4 text-cargo" />}
                  {user.role === 'shopkeeper' && <Store className="w-4 h-4 text-cargo" />}
                  {user.role === 'admin' && <ShieldCheck className="w-4 h-4 text-cargo" />}
                  <span>Dashboard</span>
                </Link>

                <Link
                  to="/profile"
                  className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-navy"
                  title="Profile"
                >
                  <UserCheck className="w-4 h-4" />
                </Link>

                <button
                  onClick={handleLogout}
                  className="p-2 rounded-xl border border-slate-200 hover:bg-red-50 text-slate-600 hover:text-red-600 transition"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden p-2 rounded-xl text-navy hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                  isActive ? 'bg-skybrand-light text-navy' : 'text-slate-700 hover:bg-slate-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-2">
            {!user ? (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 rounded-xl border border-navy text-navy font-bold text-sm"
                >
                  Login
                </Link>
                <Link
                  to="/register/truck-owner"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 rounded-xl bg-cargo text-white font-bold text-sm"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <Link
                  to={dashboardPath}
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 rounded-xl bg-navy text-white font-bold text-sm"
                >
                  Go to Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2.5 rounded-xl bg-red-50 text-red-600 font-bold text-sm"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
