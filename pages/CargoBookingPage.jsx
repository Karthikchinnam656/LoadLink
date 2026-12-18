import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Package, Route } from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function CargoBookingPage() {
  const { journeyId } = useParams();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [journey, setJourney] = useState(null);
  const [matchPreview, setMatchPreview] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    pickupLocation: searchParams.get('pickupCity') || '',
    deliveryDestination: searchParams.get('deliveryCity') || '',
    goodsCategory: 'Agricultural Products',
    goodsDescription: '',
    weightTonnes: '5',
    packagesCount: '60',
    pickupDate: '',
    deliveryDeadline: '',
    expectedBudget: '',
  });

  useEffect(() => {
    api.get(`/journeys/${journeyId}`).then((res) => {
      const j = res.data.journey;
      setJourney(j);
      setForm((prev) => ({
        ...prev,
        pickupLocation: prev.pickupLocation || j.originCity,
        deliveryDestination: prev.deliveryDestination || j.destinationCity,
        pickupDate: j.departureDate,
        deliveryDeadline: j.departureDate,
        expectedBudget: String(j.expectedPrice),
      }));
    });
  }, [journeyId]);

  useEffect(() => {
    if (!journey || !form.pickupLocation || !form.deliveryDestination) return;
    api
      .post('/journeys/match-preview', {
        journeyOrigin: journey.originCity,
        journeyDestination: journey.destinationCity,
        pickupCity: form.pickupLocation,
        deliveryCity: form.deliveryDestination,
        weightTonnes: Number(form.weightTonnes || 0),
        capacityTonnes: journey.availableCapacityTonnes,
      })
      .then((res) => setMatchPreview(res.data.match))
      .catch(() => {});
  }, [journey, form.pickupLocation, form.deliveryDestination, form.weightTonnes]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await api.post('/bookings', {
        journeyId,
        ...form,
        weightTonnes: Number(form.weightTonnes),
        packagesCount: Number(form.packagesCount),
        expectedBudget: Number(form.expectedBudget),
      });
      navigate('/bookings');
    } catch (err) {
      setError(err.response?.data?.error || 'Could not submit booking request.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!journey) return <div className="p-16 text-center text-slate-500">Loading booking form...</div>;

  return (
    <div className="bg-logistics-soft py-10 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link to={`/trucks/${journeyId}`} className="inline-flex items-center gap-1.5 text-sm font-bold text-skybrand">
          <ArrowLeft className="w-4 h-4" /> Back to Truck Details
        </Link>

        {!user || user.role !== 'shopkeeper' ? (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-4">
            <h2 className="text-2xl font-black text-navy">Shopkeeper Account Required to Book Cargo</h2>
            <p className="text-sm text-slate-600">
              Please sign in with a Shopkeeper account (or use the 1-click Demo Shopkeeper login) to send a booking request.
            </p>
            <div className="flex justify-center gap-3">
              <Link to="/login" className="px-6 py-3 rounded-xl bg-cargo text-white font-extrabold text-sm">
                Login as Shopkeeper
              </Link>
              <Link to="/register/shopkeeper" className="px-6 py-3 rounded-xl bg-navy text-white font-extrabold text-sm">
                Register Shopkeeper
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 bg-white rounded-3xl p-7 border border-slate-200 shadow-card space-y-4"
            >
              <div className="flex items-center gap-2 text-navy">
                <Package className="w-6 h-6 text-cargo" />
                <h1 className="text-2xl font-black">Book Return Cargo</h1>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold">{error}</div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Pickup City *</label>
                  <input
                    type="text"
                    required
                    value={form.pickupLocation}
                    onChange={(e) => setForm({ ...form, pickupLocation: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Delivery City *</label>
                  <input
                    type="text"
                    required
                    value={form.deliveryDestination}
                    onChange={(e) => setForm({ ...form, deliveryDestination: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Goods Category *</label>
                  <select
                    value={form.goodsCategory}
                    onChange={(e) => setForm({ ...form, goodsCategory: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  >
                    <option>Agricultural Products</option>
                    <option>Packaged Goods / Cartons</option>
                    <option>Textiles &amp; Garments</option>
                    <option>Electronics &amp; Appliances</option>
                    <option>Hardware &amp; Machinery</option>
                    <option>FMCG &amp; Retail Stock</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Total Weight (Max {journey.availableCapacityTonnes}T) *
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    max={journey.availableCapacityTonnes}
                    required
                    value={form.weightTonnes}
                    onChange={(e) => setForm({ ...form, weightTonnes: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Packages / Boxes *</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={form.packagesCount}
                    onChange={(e) => setForm({ ...form, packagesCount: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Pickup Date *</label>
                  <input
                    type="date"
                    required
                    value={form.pickupDate}
                    onChange={(e) => setForm({ ...form, pickupDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Expected Budget (₹) *</label>
                  <input
                    type="number"
                    min="500"
                    required
                    value={form.expectedBudget}
                    onChange={(e) => setForm({ ...form, expectedBudget: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Cargo Description *</label>
                <textarea
                  rows={3}
                  required
                  value={form.goodsDescription}
                  onChange={(e) => setForm({ ...form, goodsDescription: e.target.value })}
                  placeholder="Describe boxes, palletization, or special handling notes..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-cargo hover:bg-cargo-dark text-white font-extrabold text-sm shadow transition"
              >
                {submitting ? 'Sending Booking Request...' : 'Send Return-Load Booking Request'}
              </button>
            </form>

            <div className="lg:col-span-5 space-y-5">
              <div className="bg-navy text-white rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-skybrand-soft flex items-center gap-1.5">
                    <Route className="w-4 h-4 text-cargo" /> Live Route Compatibility
                  </span>
                  <span className="text-2xl font-black text-cargo">
                    {matchPreview ? `${matchPreview.compatibilityPercent}%` : '...'}
                  </span>
                </div>
                <p className="text-sm font-bold">
                  Truck Route: {journey.originCity} → {journey.destinationCity}
                </p>
                {matchPreview && (
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-white/10 p-3 rounded-xl">
                      <span className="text-skybrand-soft block">Cargo Distance</span>
                      <span className="font-extrabold">{matchPreview.cargoDistanceKm} km</span>
                    </div>
                    <div className="bg-white/10 p-3 rounded-xl">
                      <span className="text-skybrand-soft block">Est. Transit Time</span>
                      <span className="font-extrabold">{matchPreview.estimatedDurationHours} hrs</span>
                    </div>
                    <div className="bg-white/10 p-3 rounded-xl">
                      <span className="text-skybrand-soft block">Detour Distance</span>
                      <span className="font-extrabold">{matchPreview.totalDetourKm} km</span>
                    </div>
                    <div className="bg-white/10 p-3 rounded-xl">
                      <span className="text-skybrand-soft block">Suggested Price</span>
                      <span className="font-extrabold">
                        ₹{matchPreview.estimatedReturnPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-2 text-xs text-slate-600">
                <p className="font-extrabold text-navy text-sm flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Safe Booking Workflow
                </p>
                <p>1. Booking request goes straight to {journey.owner?.name}.</p>
                <p>2. Pay 30% advance only after truck owner accepts your booking.</p>
                <p>3. Track truck live on the highway corridor until delivery.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
