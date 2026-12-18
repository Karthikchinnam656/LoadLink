import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CreditCard, MapPin, Package, Search, Store, Truck } from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function ShopkeeperDashboard() {
  const { user, profile } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [journeys, setJourneys] = useState([]);

  useEffect(() => {
    Promise.all([api.get('/bookings'), api.get('/payments'), api.get('/journeys/search')])
      .then(([b, p, j]) => {
        setBookings(b.data.bookings || []);
        setPayments(p.data.payments || []);
        setJourneys((j.data.journeys || []).slice(0, 4));
      })
      .catch(() => {});
  }, []);

  const totalPaid = payments
    .filter((p) => p.status === 'confirmed')
    .reduce((s, p) => s + Number(p.amount), 0);

  return (
    <div className="bg-logistics-soft min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-gradient-to-r from-navy to-skybrand text-white rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 shadow-card">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-cargo-light flex items-center gap-1.5">
              <Store className="w-4 h-4" /> Shopkeeper Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-black mt-1">
              {profile?.shopName || user?.name}
            </h1>
            <p className="text-xs text-skybrand-soft mt-1">
              {profile?.businessCategory} • {profile?.shopAddress || user?.address}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/find-trucks"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cargo hover:bg-cargo-dark text-white font-extrabold text-sm shadow transition"
            >
              <Search className="w-4 h-4" /> Search Available Trucks
            </Link>
            <Link
              to="/payments"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-navy font-extrabold text-sm"
            >
              <CreditCard className="w-4 h-4 text-skybrand" /> Payments
            </Link>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200">
            <span className="text-xs font-bold text-slate-500">Total Bookings</span>
            <p className="text-2xl font-black text-navy mt-1">{bookings.length}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200">
            <span className="text-xs font-bold text-slate-500">Ongoing Deliveries</span>
            <p className="text-2xl font-black text-skybrand mt-1">
              {bookings.filter((b) => ['accepted', 'pickup_completed', 'in_transit'].includes(b.status)).length}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200">
            <span className="text-xs font-bold text-slate-500">Completed Trips</span>
            <p className="text-2xl font-black text-emerald-600 mt-1">
              {bookings.filter((b) => ['delivered', 'completed'].includes(b.status)).length}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200">
            <span className="text-xs font-bold text-slate-500">Total Freight Paid</span>
            <p className="text-2xl font-black text-navy mt-1">₹{totalPaid.toLocaleString('en-IN')}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* My Bookings */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-navy flex items-center gap-2">
                <Package className="w-5 h-5 text-cargo" /> My Cargo Bookings
              </h2>
              <Link to="/bookings" className="text-xs font-bold text-skybrand">
                Manage All →
              </Link>
            </div>
            {bookings.length === 0 ? (
              <p className="text-sm text-slate-500 py-6">
                No cargo bookings yet. Search available return trucks to book your first shipment!
              </p>
            ) : (
              <div className="space-y-3">
                {bookings.map((b) => (
                  <div key={b._id} className="p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-black text-navy">
                        {b.pickupLocation} → {b.deliveryDestination}
                      </p>
                      <p className="text-xs text-slate-500">
                        {b.weightTonnes}T • {b.vehicle?.model} • Status:{' '}
                        <span className="font-bold uppercase text-skybrand">{b.status.replace('_', ' ')}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/tracking/${b._id}`}
                        className="px-3 py-1.5 rounded-xl bg-skybrand-light text-navy text-xs font-bold inline-flex items-center gap-1"
                      >
                        <MapPin className="w-3.5 h-3.5 text-cargo" /> Track
                      </Link>
                      {b.balanceDue > 0 && ['accepted', 'pickup_completed', 'in_transit', 'delivered'].includes(b.status) && (
                        <Link
                          to="/payments"
                          className="px-3 py-1.5 rounded-xl bg-cargo text-white text-xs font-bold"
                        >
                          Pay Due
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recommended Return Trucks */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h2 className="text-lg font-black text-navy flex items-center gap-2 mb-4">
              <Truck className="w-5 h-5 text-skybrand" /> Available Return Trucks
            </h2>
            <div className="space-y-3">
              {journeys.map((j) => (
                <div key={j._id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-black text-navy">
                      {j.originCity} → {j.destinationCity}
                    </p>
                    <p className="text-xs text-slate-500">
                      {j.availableCapacityTonnes}T free • ₹{j.expectedPrice.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <Link
                    to={`/book/${j._id}`}
                    className="px-3.5 py-2 rounded-xl bg-navy text-white text-xs font-bold inline-flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-cargo" /> Book
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
