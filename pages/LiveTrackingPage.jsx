import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Lock, Navigation, Star, Truck } from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import RouteMapVisual from '../components/RouteMapVisual';

export default function LiveTrackingPage() {
  const { bookingId } = useParams();
  const { user } = useAuth();
  const [booking, setBooking] = useState(null);
  const [tracking, setTracking] = useState(null);
  const [cityInput, setCityInput] = useState('');
  const [progressInput, setProgressInput] = useState(50);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewMsg, setReviewMsg] = useState('');

  const loadBooking = async () => {
    const { data } = await api.get(`/bookings/${bookingId}`);
    setBooking(data.booking);
    setTracking(data.tracking);
    setProgressInput(data.tracking?.liveLocation?.progressPercent || 25);
    setCityInput(data.tracking?.liveLocation?.city || data.booking.pickupLocation);
  };

  useEffect(() => {
    loadBooking();
  }, [bookingId]);

  const updateStatus = async (status, customPct = null) => {
    await api.patch(`/bookings/${bookingId}/status`, {
      status,
      progressPercent: customPct !== null ? customPct : progressInput,
      currentCity: cityInput,
    });
    loadBooking();
  };

  const toggleSharing = async () => {
    await api.patch(`/bookings/${bookingId}/status`, {
      locationSharingEnabled: !tracking?.locationSharingEnabled,
    });
    loadBooking();
  };

  const submitReview = async (e) => {
    e.preventDefault();
    await api.post(`/bookings/${bookingId}/review`, { rating, comment });
    setReviewMsg('Thank you! Your rating has been recorded.');
    setComment('');
  };

  if (!booking) return <div className="p-16 text-center text-slate-500">Loading live tracking...</div>;

  const isOwner = user?.role === 'truck_owner' && String(booking.ownerId) === String(user?._id);
  const steps = ['accepted', 'pickup_completed', 'in_transit', 'delivered', 'completed'];
  const currentIdx = steps.indexOf(booking.status);

  return (
    <div className="bg-logistics-soft min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link to="/bookings" className="inline-flex items-center gap-1.5 text-sm font-bold text-skybrand">
          <ArrowLeft className="w-4 h-4" /> Back to Bookings
        </Link>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase text-cargo">Authorized Live Tracking</span>
              <h1 className="text-2xl font-black text-navy mt-1">
                {booking.pickupLocation} → {booking.deliveryDestination}
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                {booking.vehicle?.model} ({booking.vehicle?.maskedRegistration}) • {booking.weightTonnes}T Cargo
              </p>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-navy text-white text-xs font-extrabold uppercase">
              {booking.status.replace('_', ' ')}
            </span>
          </div>

          {/* Delivery Milestone Stepper */}
          <div className="grid grid-cols-5 gap-2 text-center text-[11px] font-bold">
            {[
              { id: 'accepted', label: 'Confirmed' },
              { id: 'pickup_completed', label: 'Cargo Loaded' },
              { id: 'in_transit', label: 'In Transit' },
              { id: 'delivered', label: 'Unloaded' },
              { id: 'completed', label: 'Completed' },
            ].map((s, idx) => (
              <div
                key={s.id}
                className={`p-2.5 rounded-xl border ${
                  idx <= currentIdx
                    ? 'bg-skybrand-light border-skybrand text-navy'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                {s.label}
              </div>
            ))}
          </div>

          <RouteMapVisual
            journeyOrigin={booking.journey?.originCity || booking.pickupLocation}
            journeyDestination={booking.journey?.destinationCity || booking.deliveryDestination}
            pickupCity={booking.pickupLocation}
            deliveryCity={booking.deliveryDestination}
            progressPercent={tracking?.liveLocation?.progressPercent || 0}
            compatibilityPercent={booking.routeCompatibility}
            distanceKm={booking.estimatedDistanceKm}
            durationHours={booking.estimatedDurationHours}
            locationSharingEnabled={tracking?.locationSharingEnabled}
            currentCity={tracking?.liveLocation?.city}
          />

          {!tracking?.locationSharingEnabled && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold flex items-center gap-2">
              <Lock className="w-4 h-4 shrink-0" />
              Driver location is protected and only visible once the truck owner enables authorized sharing for this booking.
            </div>
          )}

          {/* Truck Owner Live Progress Controls */}
          {isOwner && !['rejected', 'cancelled'].includes(booking.status) && (
            <div className="p-5 rounded-2xl bg-skybrand-light/70 border border-skybrand/20 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-black text-navy flex items-center gap-1.5">
                  <Navigation className="w-4 h-4 text-cargo" /> Truck Owner Live Telemetry Controls
                </h2>
                <button
                  onClick={toggleSharing}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold ${
                    tracking?.locationSharingEnabled
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {tracking?.locationSharingEnabled ? 'Location Sharing: ON' : 'Location Sharing: OFF'}
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Current Highway City / Hub</label>
                  <input
                    type="text"
                    value={cityInput}
                    onChange={(e) => setCityInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Route Progress ({progressInput}%)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={progressInput}
                    onChange={(e) => setProgressInput(Number(e.target.value))}
                    className="w-full accent-cargo mt-2"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => updateStatus('pickup_completed', 20)}
                  className="px-4 py-2 rounded-xl bg-navy text-white text-xs font-bold"
                >
                  Mark Pickup &amp; Loading Done
                </button>
                <button
                  onClick={() => updateStatus('in_transit')}
                  className="px-4 py-2 rounded-xl bg-skybrand text-white text-xs font-bold"
                >
                  Update In-Transit Location
                </button>
                <button
                  onClick={() => updateStatus('delivered', 100)}
                  className="px-4 py-2 rounded-xl bg-cargo text-white text-xs font-bold"
                >
                  Mark Unloaded / Delivered
                </button>
                <button
                  onClick={() => updateStatus('completed', 100)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1"
                >
                  <CheckCircle2 className="w-4 h-4" /> Complete Trip
                </button>
              </div>
            </div>
          )}

          {/* Post-Delivery Rating Box */}
          {['delivered', 'completed'].includes(booking.status) && (
            <form onSubmit={submitReview} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <h3 className="text-sm font-black text-navy flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-cargo" /> Rate Your Experience
              </h3>
              {reviewMsg && <p className="text-xs font-bold text-emerald-700">{reviewMsg}</p>}
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button type="button" key={n} onClick={() => setRating(n)} className="p-1">
                    <Star className={`w-5 h-5 ${n <= rating ? 'text-cargo fill-cargo' : 'text-slate-300'}`} />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share feedback on loading quality & punctuality..."
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                />
                <button type="submit" className="px-4 py-2 rounded-xl bg-navy text-white text-xs font-bold">
                  Submit Review
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
