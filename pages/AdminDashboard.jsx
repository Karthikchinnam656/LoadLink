import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  IndianRupee,
  ShieldCheck,
  Store,
  Truck,
  Users,
} from 'lucide-react';
import api from '../api/client';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [bookings, setBookings] = useState([]);

  const loadAdmin = async () => {
    const [oRes, uRes, rRes, bRes] = await Promise.all([
      api.get('/admin/overview'),
      api.get('/admin/users'),
      api.get('/admin/reports'),
      api.get('/admin/bookings'),
    ]);
    setStats(oRes.data.stats);
    setUsers(uRes.data.users || []);
    setReports(rRes.data.reports || []);
    setBookings(bRes.data.bookings || []);
  };

  useEffect(() => {
    loadAdmin();
  }, []);

  const updateUserStatus = async (id, accountStatus) => {
    await api.patch(`/admin/users/${id}/status`, { accountStatus });
    loadAdmin();
  };

  const resolveReport = async (id) => {
    await api.patch(`/admin/reports/${id}`, {
      status: 'resolved',
      adminNote: 'Reviewed and resolved by LOADLINK Admin.',
    });
    loadAdmin();
  };

  return (
    <div className="bg-logistics-soft min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-navy text-white rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 shadow-card">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-cargo">
              Administrator Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-black mt-1 flex items-center gap-2">
              <ShieldCheck className="w-7 h-7 text-cargo" /> LOADLINK Governance &amp; Control
            </h1>
            <p className="text-xs text-skybrand-soft mt-1">
              Verify vehicle compliance documents, manage users, monitor bookings, and resolve complaints.
            </p>
          </div>
          <Link
            to="/admin/verification"
            className="px-5 py-3 rounded-xl bg-cargo hover:bg-cargo-dark text-white font-extrabold text-sm inline-flex items-center gap-2"
          >
            <FileCheck2 className="w-4 h-4" /> Document Verification Queue (
            {stats?.pendingDocumentVerification || 0})
          </Link>
        </div>

        {/* KPI Grid */}
        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total Users', val: stats.totalUsers, icon: Users },
              { label: 'Truck Owners', val: stats.truckOwners, icon: Truck },
              { label: 'Shopkeepers', val: stats.shopkeepers, icon: Store },
              { label: 'Registered Vehicles', val: stats.registeredVehicles, icon: Truck },
              { label: 'Total Bookings', val: stats.totalBookings, icon: CheckCircle2 },
              { label: 'Pending Verifications', val: stats.pendingDocumentVerification, icon: FileCheck2 },
              { label: 'Completed Deliveries', val: stats.completedDeliveries, icon: CheckCircle2 },
              {
                label: 'Platform Revenue',
                val: `₹${Number(stats.revenueTotal || 0).toLocaleString('en-IN')}`,
                icon: IndianRupee,
              },
            ].map((k) => {
              const Icon = k.icon;
              return (
                <div key={k.label} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500">{k.label}</span>
                    <Icon className="w-4 h-4 text-skybrand" />
                  </div>
                  <p className="text-2xl font-black text-navy mt-2">{k.val}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* User Management */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <h2 className="text-lg font-black text-navy mb-4">Manage Users &amp; Account Status</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                  <th className="py-3 pr-4">Name</th>
                  <th className="py-3 pr-4">Role</th>
                  <th className="py-3 pr-4">Email / Mobile</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u._id}>
                    <td className="py-3 pr-4 font-bold text-navy">{u.name}</td>
                    <td className="py-3 pr-4 capitalize">{u.role.replace('_', ' ')}</td>
                    <td className="py-3 pr-4 text-xs text-slate-600">
                      {u.email} • {u.mobile}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase ${
                          u.accountStatus === 'active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {u.accountStatus}
                      </span>
                    </td>
                    <td className="py-3">
                      {u.role !== 'admin' && (
                        <div className="flex gap-2">
                          {u.accountStatus !== 'active' ? (
                            <button
                              onClick={() => updateUserStatus(u._id, 'active')}
                              className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                            >
                              Approve / Activate
                            </button>
                          ) : (
                            <button
                              onClick={() => updateUserStatus(u._id, 'suspended')}
                              className="px-3 py-1 rounded-lg bg-red-50 text-red-700 text-xs font-bold"
                            >
                              Suspend
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Reports & Bookings Monitor */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h2 className="text-lg font-black text-navy mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-cargo" /> Complaints &amp; Support Tickets
            </h2>
            <div className="space-y-3">
              {reports.map((r) => (
                <div key={r._id} className="p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase text-skybrand">{r.category}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        r.status === 'resolved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {r.status}
                    </span>
                  </div>
                  <p className="text-sm font-black text-navy">{r.subject}</p>
                  <p className="text-xs text-slate-600">{r.description}</p>
                  {r.status !== 'resolved' && (
                    <button
                      onClick={() => resolveReport(r._id)}
                      className="px-3 py-1.5 rounded-lg bg-navy text-white text-xs font-bold"
                    >
                      Mark Resolved
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h2 className="text-lg font-black text-navy mb-4">Recent Booking Activity</h2>
            <div className="space-y-3">
              {bookings.slice(0, 6).map((b) => (
                <div key={b._id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-black text-navy">
                      {b.pickupLocation} → {b.deliveryDestination}
                    </p>
                    <p className="text-slate-500">
                      {b.weightTonnes}T • ₹{b.agreedPrice.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 font-bold uppercase text-navy">
                    {b.status.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
