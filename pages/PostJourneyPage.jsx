import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Route } from 'lucide-react';
import api from '../api/client';

export default function PostJourneyPage() {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [cities, setCities] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    vehicleId: '',
    outboundFrom: 'Delhi',
    originCity: 'Guntur',
    destinationCity: 'Delhi',
    waypoints: 'Vijayawada, Hyderabad, Nagpur',
    availableCapacityTonnes: '14',
    departureDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    expectedPrice: '32000',
    notes: '',
  });

  useEffect(() => {
    api.get('/vehicles/mine').then((r) => {
      const list = r.data.vehicles || [];
      setVehicles(list);
      if (list.length > 0) {
        setForm((prev) => ({
          ...prev,
          vehicleId: list[0]._id,
          availableCapacityTonnes: String(list[0].capacityTonnes),
        }));
      }
    });
    api.get('/journeys/cities').then((r) => setCities(r.data.cities || [])).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await api.post('/journeys', form);
      navigate('/owner/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Could not publish return journey.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-logistics-soft py-10 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 space-y-6">
        <Link to="/owner/dashboard" className="inline-flex items-center gap-1.5 text-sm font-bold text-skybrand">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-card">
          <h1 className="text-2xl font-black text-navy flex items-center gap-2">
            <Route className="w-6 h-6 text-cargo" /> Post Empty Return Journey
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Publish your return corridor so LOADLINK can match shopkeeper cargo along your highway route.
          </p>

          {vehicles.length === 0 ? (
            <div className="mt-6 p-6 rounded-2xl bg-amber-50 border border-amber-200 text-sm">
              <p className="font-bold text-amber-900">You need to register a vehicle first.</p>
              <Link to="/owner/add-vehicle" className="mt-3 inline-block px-4 py-2 rounded-xl bg-navy text-white text-xs font-bold">
                Add Vehicle Now
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold">{error}</div>}

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Select Registered Truck *</label>
                <select
                  value={form.vehicleId}
                  onChange={(e) => setForm({ ...form, vehicleId: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                >
                  {vehicles.map((v) => (
                    <option key={v._id} value={v._id}>
                      {v.registrationNumber} — {v.model} ({v.capacityTonnes}T)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Outbound Origin</label>
                  <input
                    list="post-cities"
                    value={form.outboundFrom}
                    onChange={(e) => setForm({ ...form, outboundFrom: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Return From (Pickup City) *</label>
                  <input
                    list="post-cities"
                    required
                    value={form.originCity}
                    onChange={(e) => setForm({ ...form, originCity: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Return Destination *</label>
                  <input
                    list="post-cities"
                    required
                    value={form.destinationCity}
                    onChange={(e) => setForm({ ...form, destinationCity: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
              </div>

              <datalist id="post-cities">
                {cities.map((c) => (
                  <option key={c.name} value={c.name} />
                ))}
              </datalist>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Highway Waypoints (comma-separated)</label>
                <input
                  type="text"
                  value={form.waypoints}
                  onChange={(e) => setForm({ ...form, waypoints: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Available Capacity (T) *</label>
                  <input
                    type="number"
                    step="0.5"
                    required
                    value={form.availableCapacityTonnes}
                    onChange={(e) => setForm({ ...form, availableCapacityTonnes: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Departure Date *</label>
                  <input
                    type="date"
                    required
                    value={form.departureDate}
                    onChange={(e) => setForm({ ...form, departureDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Expected Price (₹) *</label>
                  <input
                    type="number"
                    min="500"
                    required
                    value={form.expectedPrice}
                    onChange={(e) => setForm({ ...form, expectedPrice: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Trip Notes</label>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Optional details about loading bay, tarpaulin cover, or flexible stops..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-cargo hover:bg-cargo-dark text-white font-extrabold text-sm shadow transition"
              >
                {submitting ? 'Publishing Return Journey...' : 'Publish Return Journey on LOADLINK'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
