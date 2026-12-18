import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { KeyRound, ShieldCheck, Store, Truck } from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { setSession } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [roleTab, setRoleTab] = useState('truck_owner');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const demoAccounts = {
    truck_owner: {
      label: 'Demo Truck Owner (Rajesh Sharma)',
      identifier: 'owner@loadlink.in',
      password: 'Loadlink@123',
      target: '/owner/dashboard',
    },
    shopkeeper: {
      label: 'Demo Shopkeeper (Kiran Agro Guntur)',
      identifier: 'shop@loadlink.in',
      password: 'Loadlink@123',
      target: '/shopkeeper/dashboard',
    },
    admin: {
      label: 'Demo Admin (LOADLINK Verification)',
      identifier: 'admin@loadlink.in',
      password: 'Admin@123',
      target: '/admin/dashboard',
    },
  };

  const performLogin = async (loginId, loginPass, expectedRole) => {
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', {
        identifier: loginId,
        password: loginPass,
        expectedRole,
      });
      setSession(data.token, data.user, data.profile);
      const fallback =
        data.user.role === 'truck_owner'
          ? '/owner/dashboard'
          : data.user.role === 'shopkeeper'
          ? '/shopkeeper/dashboard'
          : '/admin/dashboard';
      navigate(location.state?.from || fallback, { replace: true });
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    performLogin(identifier, password, roleTab);
  };

  const fillAndLoginDemo = (role) => {
    const d = demoAccounts[role];
    setRoleTab(role);
    setIdentifier(d.identifier);
    setPassword(d.password);
    performLogin(d.identifier, d.password, role);
  };

  return (
    <div className="min-h-[85vh] bg-logistics-soft py-12 px-4 flex items-center justify-center">
      <div className="max-w-4xl w-full grid md:grid-cols-12 bg-white rounded-3xl shadow-card border border-slate-200 overflow-hidden">
        {/* Left Visual Panel */}
        <div className="md:col-span-5 bg-logistics-hero text-white p-8 flex flex-col justify-between">
          <div>
            <span className="px-3 py-1 rounded-full bg-white/10 text-cargo text-xs font-extrabold uppercase">
              Two User Portals + Admin
            </span>
            <h1 className="mt-4 text-3xl font-black leading-tight">
              Welcome Back to <span className="text-cargo">LOADLINK</span>
            </h1>
            <p className="mt-3 text-sm text-skybrand-soft leading-relaxed">
              Independent role-based portals for Truck Owners, Shopkeepers, and LOADLINK Verification Admins.
            </p>
          </div>

          <div className="mt-8 space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-skybrand-soft">
              1-Click Hackathon Demo Access
            </p>
            {Object.entries(demoAccounts).map(([role, info]) => (
              <button
                key={role}
                type="button"
                onClick={() => fillAndLoginDemo(role)}
                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold transition flex items-center justify-between"
              >
                <span>{info.label}</span>
                <KeyRound className="w-3.5 h-3.5 text-cargo shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-8">
          <h2 className="text-2xl font-black text-navy">Sign In to Your Portal</h2>
          <p className="text-xs text-slate-500 mt-1">Select your account type below to log in.</p>

          {/* Portal Selector Tabs */}
          <div className="mt-5 grid grid-cols-3 gap-2 bg-slate-100 p-1.5 rounded-2xl">
            {[
              { id: 'truck_owner', label: 'Truck Owner', icon: Truck },
              { id: 'shopkeeper', label: 'Shopkeeper', icon: Store },
              { id: 'admin', label: 'Admin', icon: ShieldCheck },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setRoleTab(tab.id);
                    setError('');
                  }}
                  className={`py-2.5 px-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
                    roleTab === tab.id
                      ? 'bg-navy text-white shadow'
                      : 'text-slate-600 hover:text-navy'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {error && (
            <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Email Address or Mobile Number
              </label>
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={
                  roleTab === 'truck_owner'
                    ? 'owner@loadlink.in'
                    : roleTab === 'shopkeeper'
                    ? 'shop@loadlink.in'
                    : 'admin@loadlink.in'
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-skybrand outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-skybrand outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-cargo hover:bg-cargo-dark text-white font-extrabold text-sm shadow transition disabled:opacity-60"
            >
              {loading
                ? 'Signing In...'
                : `Login as ${roleTab.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}`}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-500 font-medium">New to LOADLINK?</span>
            <div className="flex gap-3 font-bold">
              <Link to="/register/truck-owner" className="text-skybrand hover:text-navy">
                Register Truck Owner
              </Link>
              <span className="text-slate-300">|</span>
              <Link to="/register/shopkeeper" className="text-cargo hover:text-cargo-dark">
                Register Shopkeeper
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
