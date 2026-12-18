import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  IndianRupee,
  MapPin,
  PlusCircle,
  Route,
  ShieldAlert,
  ShieldCheck,
  Truck,
  XCircle,
} from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function TruckOwnerDashboard() {
  const { user, profile } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [journeys, setJourneys] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [priceOverride, setPriceOverride] = useState({});

  const loadData = async () => {
    try {
      const [vRes, jRes, bRes] = await Promise.all([
        api.get('/vehicles/mine'),
        api.get('/journeys/mine'),
        api.get('/bookings'),
      ]);
      setVehicles(vRes.data.vehicles || []);
      setJourneys(jRes.data.journeys || []);
      setBookings(bRes.data.bookings || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const respondBooking = async (bookingId, action) => {
    await api.patch(`/bookings/${bookingId}/respond`, {
      action,
      finalPrice: priceOverride[bookingId] ? Number(priceOverride[bookingId]) : undefined,
    });
    loadData();
  };

  const pendingBookings = bookings.filter((b) => b.status === 'requested');
  const activeBookings = bookings.filter((b) =>
    ['accepted', 'pickup_completed', 'in_transit'].includes(b.status)
  );
  const completedBookings = bookings.filter((b) => ['delivered', 'completed'].includes(b.status));
  const verifiedCount = vehicles.filter((v) => v.verificationStatus === 'verified').length;

  return (
    <div className="bg-logistics-soft min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="bg-logistics-hero text-white rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 shadow-card">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-cargo">
              Truck Owner Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-black mt-1">Welcome, {user?.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
              {profile?.verificationStatus === 'verified' || verifiedCount > 0 ? (
                <span className="inline-flex items-center gap-1 bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 px-3 py-1 rounded-full font-bold">
                  <ShieldCheck className="w-4 h-4" /> Verified Owner
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 bg-amber-500/20 border border-amber-400/40 text-amber-200 px-3 py-1 rounded-full font-bold">
                  <ShieldAlert className="w-4 h-4" /> Verification Pending
                </span>
              )}
              <span className="text-skybrand-soft">
                {vehicles.length} Registered Trucks • {journeys.length} Return Journeys
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/owner/add-vehicle"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-navy font-extrabold text-xs sm:text-sm hover:bg-skybrand-light transition"
            >
              <PlusCircle className="w-4 h-4 text-skybrand" /> Add Truck &amp; Docs
            </Link>
            <Link
              to="/owner/post-journey"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cargo text-white font-extrabold text-xs sm:text-sm hover:bg-cargo-dark transition"
            >
              <Route className="w-4 h-4" /> Post Return Journey
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { label: 'Registered Trucks', val: vehicles.length, icon: Truck, color: 'text-skybrand' },
            { label: 'Available Return Trips', val: journeys.filter((j) => j.status === 'available').length, icon: Route, color: 'text-navy' },
            { label: 'Pending Requests', val: pendingBookings.length, icon: Clock, color: 'text-cargo' },
            { label: 'Completed Deliveries', val: completedBookings.length, icon: CheckCircle2, color: 'text-emerald-600' },
            {
              label: 'Total Earnings',
              val: `₹${Number(profile?.totalEarnings || 0).toLocaleString('en-IN')}`,
              icon: IndianRupee,
              color: 'text-emerald-700',
            },
          ].map((k) => {
            const Icon = k.icon;
            return (
              <div key={k.label} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">{k.label}</span>
                  <Icon className={`w-5 h-5 ${k.color}`} />
                </div>
                <p className="mt-2 text-2xl font-black text-navy">{loading ? '...' : k.val}</p>
              </div>
            );
          })}
        </div>

        {/* Pending Booking Requests */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-navy">
              Incoming Return-Load Booking Requests ({pendingBookings.length})
            </h2>
            <Link to="/bookings" className="text-xs font-bold text-skybrand hover:text-navy">
              View All Bookings →
            </Link>
          </div>

          {pendingBookings.length === 0 ? (
            <p className="text-sm text-slate-500 py-4">
              No pending booking requests right now. Post a return journey to receive matched cargo requests.
            </p>
          ) : (
            <div className="space-y-4">
              {pendingBookings.map((b) => (
                <div
                  key={b._id}
                  className="p-4 rounded-2xl border border-cargo/30 bg-cargo-light/30 flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-cargo text-white text-[11px] font-extrabold">
                        {b.routeCompatibility}% Match
                      </span>
                      <span className="text-xs font-bold text-slate-500">
                        From {b.shopkeeper?.shopName || b.shopkeeper?.name}
                      </span>
                    </div>
                    <h3 className="text-base font-black text-navy">
                      {b.pickupLocation} → {b.deliveryDestination}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {b.goodsCategory} • {b.weightTonnes} Tonnes • {b.packagesCount} packages • Pickup: {b.pickupDate}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="number"
                      placeholder={`₹${b.agreedPrice}`}
                      value={priceOverride[b._id] || ''}
                      onChange={(e) => setPriceOverride({ ...priceOverride, [b._id]: e.target.value })}
                      className="w-28 px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
                      title="Optional final price override"
                    />
                    <button
                      onClick={() => respondBooking(b._id, 'accept')}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Accept
                    </button>
                    <button
                      onClick={() => respondBooking(b._id, 'reject')}
                      className="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-extrabold inline-flex items-center gap-1"
                    >
                      <XCircle className="w-4 h-4" /> Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Active Deliveries & My Fleet */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h2 className="text-lg font-black text-navy mb-4">Active / Accepted Deliveries</h2>
            {activeBookings.length === 0 ? (
              <p className="text-sm text-slate-500">No active deliveries in progress.</p>
            ) : (
              <div className="space-y-3">
                {activeBookings.map((b) => (
                  <div key={b._id} className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-black text-navy">
                        {b.pickupLocation} → {b.deliveryDestination}
                      </p>
                      <p className="text-xs text-slate-500">
                        Status: <span className="font-bold text-skybrand uppercase">{b.status.replace('_', ' ')}</span> • ₹
                        {b.agreedPrice.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <Link
                      to={`/tracking/${b._id}`}
                      className="px-3.5 py-2 rounded-xl bg-navy text-white text-xs font-bold inline-flex items-center gap-1"
                    >
                      <MapPin className="w-3.5 h-3.5 text-cargo" /> Update / Track
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-navy">My Trucks &amp; Verification</h2>
              <Link to="/payments" className="text-xs font-bold text-skybrand inline-flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5" /> Payouts
              </Link>
            </div>
            <div className="space-y-3">
              {vehicles.map((v) => (
                <div key={v._id} className="p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={v.photos?.[0] || '/images/truck-loading-forklift.jpg'}
                      alt={v.model}
                      className="w-14 h-12 rounded-xl object-cover"
                    />
                    <div>
                      <p className="text-sm font-black text-navy">{v.model}</p>
                      <p className="text-xs text-slate-500">
                        {v.registrationNumber} • {v.capacityTonnes}T • {v.documents?.length || 0} docs
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase ${
                      v.verificationStatus === 'verified'
                        ? 'bg-emerald-100 text-emerald-800'
                        : v.verificationStatus === 'rejected'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {v.verificationStatus}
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
