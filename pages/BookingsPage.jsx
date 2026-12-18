import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CreditCard, MapPin, Package, XCircle } from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function BookingsPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    try {
      const { data } = await api.get('/bookings');
      setBookings(data.bookings || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const respond = async (id, action) => {
    await api.patch(`/bookings/${id}/respond`, { action });
    loadBookings();
  };

  const cancelBooking = async (id) => {
    await api.patch(`/bookings/${id}/status`, { status: 'cancelled', reason: 'Cancelled by shopkeeper' });
    loadBookings();
  };

  return (
    <div className="bg-logistics-soft min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase text-cargo">Booking Management</span>
            <h1 className="text-3xl font-black text-navy">All Return-Load Bookings</h1>
          </div>
          {user?.role === 'shopkeeper' && (
            <Link to="/find-trucks" className="px-5 py-2.5 rounded-xl bg-cargo text-white font-bold text-sm">
              + Book Another Truck
            </Link>
          )}
        </div>

        {loading ? (
          <div className="py-16 text-center text-slate-500">Loading bookings...</div>
        ) : bookings.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-slate-200">
            <Package className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="font-bold text-navy">No bookings found yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b._id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-navy text-white text-[11px] font-extrabold uppercase">
                        {b.status.replace('_', ' ')}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-skybrand-light text-skybrand text-[11px] font-extrabold">
                        {b.routeCompatibility}% Route Match
                      </span>
                    </div>
                    <h2 className="text-xl font-black text-navy mt-2">
                      {b.pickupLocation} → {b.deliveryDestination}
                    </h2>
                    <p className="text-xs text-slate-600 mt-1">
                      {b.goodsCategory} • {b.weightTonnes}T • {b.packagesCount} boxes • Truck: {b.vehicle?.model} ({b.vehicle?.maskedRegistration})
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-slate-500 font-semibold">Agreed Freight</p>
                    <p className="text-2xl font-black text-navy">₹{b.agreedPrice.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-slate-500">
                      Paid: ₹{b.paidAmount.toLocaleString('en-IN')} • Due: ₹{b.balanceDue.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-slate-500">
                    Owner: <strong className="text-navy">{b.owner?.name}</strong> • Shop:{' '}
                    <strong className="text-navy">{b.shopkeeper?.shopName}</strong>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {user?.role === 'truck_owner' && b.status === 'requested' && (
                      <>
                        <button
                          onClick={() => respond(b._id, 'accept')}
                          className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold inline-flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-4 h-4" /> Accept Booking
                        </button>
                        <button
                          onClick={() => respond(b._id, 'reject')}
                          className="px-4 py-2 rounded-xl bg-red-50 text-red-700 text-xs font-extrabold inline-flex items-center gap-1"
                        >
                          <XCircle className="w-4 h-4" /> Reject
                        </button>
                      </>
                    )}

                    {user?.role === 'shopkeeper' && ['requested', 'accepted'].includes(b.status) && (
                      <button
                        onClick={() => cancelBooking(b._id)}
                        className="px-3.5 py-2 rounded-xl border border-red-200 text-red-600 text-xs font-bold hover:bg-red-50"
                      >
                        Cancel Booking
                      </button>
                    )}

                    {user?.role === 'shopkeeper' && b.balanceDue > 0 && !['rejected', 'cancelled'].includes(b.status) && (
                      <Link
                        to="/payments"
                        className="px-4 py-2 rounded-xl bg-cargo text-white text-xs font-extrabold inline-flex items-center gap-1"
                      >
                        <CreditCard className="w-4 h-4" /> Pay Freight
                      </Link>
                    )}

                    <Link
                      to={`/tracking/${b._id}`}
                      className="px-4 py-2 rounded-xl bg-navy text-white text-xs font-extrabold inline-flex items-center gap-1"
                    >
                      <MapPin className="w-4 h-4 text-cargo" /> Live Tracking
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
