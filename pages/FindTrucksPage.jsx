import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Filter, MapPin, Route, Search, ShieldCheck, Star, Truck } from 'lucide-react';
import api from '../api/client';

export default function FindTrucksPage() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    pickupCity: searchParams.get('pickupCity') || '',
    deliveryCity: searchParams.get('deliveryCity') || '',
    departureDate: '',
    category: 'All',
    minCapacity: '',
    maxPrice: '',
    verifiedOnly: false,
  });
  const [cities, setCities] = useState([]);
  const [journeys, setJourneys] = useState([]);
  const [engineLabel, setEngineLabel] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchTrucks = async (activeFilters = filters) => {
    setLoading(true);
    try {
      const params = {};
      Object.entries(activeFilters).forEach(([k, v]) => {
        if (v !== '' && v !== false && v !== 'All') params[k] = v;
      });
      const { data } = await api.get('/journeys/search', { params });
      setJourneys(data.journeys || []);
      setEngineLabel(data.searchContext?.routingEngine || '');
    } catch {
      setJourneys([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    api.get('/journeys/cities').then((r) => setCities(r.data.cities || [])).catch(() => {});
    fetchTrucks();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTrucks(filters);
  };

  return (
    <div className="bg-logistics-soft min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Search Header */}
        <div className="bg-logistics-hero text-white rounded-3xl p-6 sm:p-8 shadow-card mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-cargo">
                Smart Return-Load Search
              </span>
              <h1 className="text-2xl sm:text-3xl font-black mt-1">Find Available Return Trucks</h1>
            </div>
            {engineLabel && (
              <span className="px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold text-skybrand-soft flex items-center gap-1.5">
                <Route className="w-4 h-4 text-cargo" /> {engineLabel}
              </span>
            )}
          </div>

          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-skybrand-soft mb-1">Pickup City</label>
              <input
                list="city-options"
                value={filters.pickupCity}
                onChange={(e) => setFilters({ ...filters, pickupCity: e.target.value })}
                placeholder="e.g., Guntur"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-navy text-sm font-semibold outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-skybrand-soft mb-1">Delivery City</label>
              <input
                list="city-options"
                value={filters.deliveryCity}
                onChange={(e) => setFilters({ ...filters, deliveryCity: e.target.value })}
                placeholder="e.g., Nagpur or Delhi"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-navy text-sm font-semibold outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-skybrand-soft mb-1">Departure Date</label>
              <input
                type="date"
                value={filters.departureDate}
                onChange={(e) => setFilters({ ...filters, departureDate: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-navy text-sm font-semibold outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-skybrand-soft mb-1">Truck Category</label>
              <select
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-navy text-sm font-semibold outline-none"
              >
                <option value="All">All Categories</option>
                <option value="Container">Container Truck</option>
                <option value="Closed Body">Closed Body Cargo</option>
                <option value="Open Body">Open Body 10-Wheeler</option>
                <option value="Light Commercial">LCV / Mini Truck</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-skybrand-soft mb-1">Min Capacity (T)</label>
              <input
                type="number"
                min="1"
                value={filters.minCapacity}
                onChange={(e) => setFilters({ ...filters, minCapacity: e.target.value })}
                placeholder="e.g., 5"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-navy text-sm font-semibold outline-none"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-cargo hover:bg-cargo-dark text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow transition"
              >
                <Search className="w-4 h-4" /> Match Trucks
              </button>
            </div>
          </form>

          <datalist id="city-options">
            {cities.map((c) => (
              <option key={c.name} value={c.name} />
            ))}
          </datalist>

          {/* Secondary Filter Bar */}
          <div className="mt-4 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 cursor-pointer font-semibold">
                <input
                  type="checkbox"
                  checked={filters.verifiedOnly}
                  onChange={(e) => {
                    const updated = { ...filters, verifiedOnly: e.target.checked };
                    setFilters(updated);
                    fetchTrucks(updated);
                  }}
                  className="rounded text-cargo"
                />
                <span>Verified Vehicles Only</span>
              </label>

              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-cargo" />
                <span>Max Budget (₹):</span>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                  placeholder="Any"
                  className="w-24 px-2.5 py-1 rounded-lg bg-white text-navy font-bold outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-skybrand-soft">Quick Try:</span>
              {[
                { p: 'Guntur', d: 'Nagpur' },
                { p: 'Guntur', d: 'Hyderabad' },
                { p: 'Bengaluru', d: 'Mumbai' },
              ].map((q) => (
                <button
                  key={`${q.p}-${q.d}`}
                  type="button"
                  onClick={() => {
                    const updated = { ...filters, pickupCity: q.p, deliveryCity: q.d };
                    setFilters(updated);
                    fetchTrucks(updated);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-bold transition"
                >
                  {q.p} → {q.d}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="py-20 text-center text-slate-500 font-semibold">Calculating route matches...</div>
        ) : journeys.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
            <Truck className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h2 className="text-xl font-black text-navy">No Return Trucks Matched This Filter</h2>
            <p className="text-sm text-slate-600 mt-1">
              Try clearing price/capacity filters or searching major corridors like Guntur → Nagpur or Delhi.
            </p>
            <button
              onClick={() => {
                const reset = {
                  pickupCity: '',
                  deliveryCity: '',
                  departureDate: '',
                  category: 'All',
                  minCapacity: '',
                  maxPrice: '',
                  verifiedOnly: false,
                };
                setFilters(reset);
                fetchTrucks(reset);
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-navy text-white text-sm font-bold"
            >
              Show All Available Return Journeys
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {journeys.map((j) => (
              <div
                key={j._id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-card transition flex flex-col"
              >
                <div className="relative h-48">
                  <img
                    src={j.vehicle?.photos?.[0] || '/images/truck-loading-forklift.jpg'}
                    alt={j.vehicle?.model}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    {j.vehicle?.verificationStatus === 'verified' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold shadow">
                        <ShieldCheck className="w-3.5 h-3.5" /> Verified Truck
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-amber-500 text-white text-xs font-bold shadow">
                        Verification Pending
                      </span>
                    )}
                  </div>
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-cargo text-white text-xs font-extrabold shadow">
                    {j.routeMatch?.compatibilityPercent || 95}% Match
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold uppercase text-skybrand">
                        {j.vehicle?.category}
                      </span>
                      <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-cargo fill-cargo" /> {j.owner?.ratingAvg || 4.8}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-navy mt-1">
                      {j.originCity} → {j.destinationCity}
                    </h3>

                    <p className="text-xs text-slate-500 mt-1">
                      {j.vehicle?.model} • Reg: <span className="font-bold">{j.vehicle?.maskedRegistration}</span>
                    </p>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                        <span className="text-slate-500 block">Free Capacity</span>
                        <span className="font-extrabold text-navy">{j.availableCapacityTonnes} Tonnes</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                        <span className="text-slate-500 block">Available Date</span>
                        <span className="font-extrabold text-navy">{j.departureDate}</span>
                      </div>
                    </div>

                    {j.routeMatch && (
                      <div className="mt-3 p-2.5 rounded-xl bg-skybrand-light text-xs text-navy font-semibold flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-skybrand" />
                          {j.routeMatch.cargoDistanceKm} km • {j.routeMatch.estimatedDurationHours}h
                        </span>
                        <span className="text-emerald-700 font-bold">
                          +{j.routeMatch.totalDetourKm} km detour
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold text-slate-500 block">Expected Freight</span>
                      <span className="text-xl font-black text-navy">
                        ₹{j.expectedPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        to={`/trucks/${j._id}`}
                        className="px-3.5 py-2 rounded-xl border border-slate-300 text-navy text-xs font-bold hover:bg-slate-50"
                      >
                        Details
                      </Link>
                      <Link
                        to={`/book/${j._id}?pickupCity=${encodeURIComponent(filters.pickupCity || j.originCity)}&deliveryCity=${encodeURIComponent(filters.deliveryCity || j.destinationCity)}`}
                        className="px-4 py-2 rounded-xl bg-cargo hover:bg-cargo-dark text-white text-xs font-extrabold transition"
                      >
                        Book Now
                      </Link>
                    </div>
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
