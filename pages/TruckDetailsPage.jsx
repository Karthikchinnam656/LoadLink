import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, ShieldCheck, Star, Truck } from 'lucide-react';
import api from '../api/client';
import RouteMapVisual from '../components/RouteMapVisual';

export default function TruckDetailsPage() {
  const { id } = useParams();
  const [journey, setJourney] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/journeys/${id}`)
      .then((res) => {
        setJourney(res.data.journey);
        setReviews(res.data.reviews || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-16 text-center text-slate-500">Loading truck details...</div>;
  if (!journey) return <div className="p-16 text-center text-red-600 font-bold">Return journey not found.</div>;

  return (
    <div className="bg-logistics-soft py-10 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link to="/find-trucks" className="inline-flex items-center gap-1.5 text-sm font-bold text-skybrand hover:text-navy">
          <ArrowLeft className="w-4 h-4" /> Back to Truck Search
        </Link>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-card">
              <img
                src={journey.vehicle?.photos?.[0] || '/images/truck-loading-forklift.jpg'}
                alt={journey.vehicle?.model}
                className="w-full h-72 object-cover"
              />
              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-extrabold uppercase text-skybrand">
                      {journey.vehicle?.category}
                    </span>
                    <h1 className="text-2xl font-black text-navy mt-0.5">
                      {journey.originCity} → {journey.destinationCity}
                    </h1>
                  </div>
                  {journey.vehicle?.verificationStatus === 'verified' ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                      <ShieldCheck className="w-4 h-4" /> Admin Verified Vehicle
                    </span>
                  ) : (
                    <span className="px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold">
                      Verification Pending
                    </span>
                  )}
                </div>

                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50">
                    <span className="text-slate-500 block">Vehicle Model</span>
                    <span className="font-extrabold text-navy">{journey.vehicle?.model}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50">
                    <span className="text-slate-500 block">Reg. Number</span>
                    <span className="font-extrabold text-navy">{journey.vehicle?.maskedRegistration}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50">
                    <span className="text-slate-500 block">Free Capacity</span>
                    <span className="font-extrabold text-navy">{journey.availableCapacityTonnes} Tonnes</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50">
                    <span className="text-slate-500 block">Departure Date</span>
                    <span className="font-extrabold text-navy">{journey.departureDate}</span>
                  </div>
                </div>

                {journey.notes && (
                  <p className="mt-4 text-sm text-slate-600 bg-skybrand-light/60 p-4 rounded-2xl">
                    {journey.notes}
                  </p>
                )}

                {journey.waypoints?.length > 0 && (
                  <div className="mt-4">
                    <p className="text-xs font-bold text-slate-500 uppercase mb-2">Highway Corridor Waypoints</p>
                    <div className="flex flex-wrap gap-2">
                      {journey.waypoints.map((w) => (
                        <span key={w} className="px-3 py-1 rounded-full bg-slate-100 text-navy text-xs font-bold">
                          {w}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <RouteMapVisual
              journeyOrigin={journey.originCity}
              journeyDestination={journey.destinationCity}
              pickupCity={journey.originCity}
              deliveryCity={journey.destinationCity}
              progressPercent={100}
              compatibilityPercent={journey.routeMatch?.compatibilityPercent || 96}
              distanceKm={journey.routeMatch?.cargoDistanceKm || 600}
              durationHours={journey.routeMatch?.estimatedDurationHours || 12}
            />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card">
              <p className="text-xs font-bold uppercase text-slate-500">Return Load Quote</p>
              <p className="text-3xl font-black text-navy mt-1">
                ₹{journey.expectedPrice.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-emerald-700 font-semibold mt-1">
                Includes return-corridor discount • Final price agreed by truck owner
              </p>

              <div className="mt-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center font-black">
                    {journey.owner?.name?.[0] || 'T'}
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-navy">{journey.owner?.name}</p>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-cargo fill-cargo" /> {journey.owner?.ratingAvg} (
                      {journey.owner?.ratingCount} trips)
                    </p>
                  </div>
                </div>
                {journey.owner?.verificationStatus === 'verified' && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                )}
              </div>

              <div className="mt-6 space-y-3">
                <Link
                  to={`/book/${journey._id}`}
                  className="w-full py-3.5 rounded-xl bg-cargo hover:bg-cargo-dark text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow transition"
                >
                  <Truck className="w-4 h-4" /> Book This Return Truck
                </Link>
                <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                  <Calendar className="w-3.5 h-3.5" /> Ready for loading on {journey.departureDate}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200">
              <h3 className="text-base font-black text-navy mb-3">Shopkeeper Reviews</h3>
              {reviews.length === 0 ? (
                <p className="text-xs text-slate-500">No reviews posted yet for this owner.</p>
              ) : (
                <div className="space-y-3">
                  {reviews.map((r) => (
                    <div key={r._id} className="p-3.5 rounded-2xl bg-slate-50 text-xs">
                      <div className="flex items-center gap-1 text-cargo mb-1">
                        {[...Array(r.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-cargo" />
                        ))}
                      </div>
                      <p className="text-slate-700">{r.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
