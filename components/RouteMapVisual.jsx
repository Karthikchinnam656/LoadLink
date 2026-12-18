import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Truck } from 'lucide-react';

/**
 * Corridor & Live Tracking Map Visualizer.
 * Uses clean highway corridor SVG projection with animated truck position,
 * pickup/destination pins, detour indicator, and optional Google Maps link.
 */
export default function RouteMapVisual({
  journeyOrigin = 'Guntur',
  journeyDestination = 'Delhi',
  pickupCity = 'Guntur',
  deliveryCity = 'Nagpur',
  progressPercent = 45,
  compatibilityPercent = 94,
  distanceKm = 740,
  durationHours = 14.5,
  locationSharingEnabled = true,
  currentCity = '',
}) {
  const pct = Math.max(0, Math.min(100, Number(progressPercent || 0)));

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      <div className="bg-navy px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-white">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <Navigation className="w-4 h-4 text-cargo" />
          <span>Corridor Route Map</span>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="bg-white/10 px-2.5 py-1 rounded-full">
            {distanceKm} km • ~{durationHours} hrs
          </span>
          <span className="bg-cargo px-2.5 py-1 rounded-full font-extrabold">
            {compatibilityPercent}% Match
          </span>
        </div>
      </div>

      {/* Visual Highway Map Grid */}
      <div className="relative h-56 bg-gradient-to-br from-skybrand-light via-slate-50 to-skybrand-soft/40 p-5 flex flex-col justify-between overflow-hidden">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(to right, #2999D6 1px, transparent 1px), linear-gradient(to bottom, #2999D6 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Top Corridor Banner */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <div className="bg-white/95 backdrop-blur px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-navy shadow-sm">
            Truck Return Corridor: <span className="text-skybrand">{journeyOrigin}</span> →{' '}
            <span className="text-skybrand">{journeyDestination}</span>
          </div>
          {locationSharingEnabled ? (
            <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              Authorized Live Tracking Active
            </span>
          ) : (
            <span className="bg-amber-50 border border-amber-200 text-amber-800 px-3 py-1 rounded-full text-xs font-bold">
              Location Hidden Until Owner Approves
            </span>
          )}
        </div>

        {/* SVG Route Path */}
        <div className="relative z-10 my-auto px-4">
          <div className="relative h-3 bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-navy via-skybrand to-cargo rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${locationSharingEnabled ? pct : 0}%` }}
              transition={{ duration: 0.8 }}
            />
          </div>

          {/* Moving Truck Pin */}
          {locationSharingEnabled && (
            <motion.div
              initial={{ left: '0%' }}
              animate={{ left: `calc(${pct}% - 16px)` }}
              transition={{ duration: 0.8 }}
              className="absolute -top-6 flex flex-col items-center"
            >
              <div className="bg-cargo text-white p-1.5 rounded-full shadow-lg border-2 border-white">
                <Truck className="w-4 h-4" />
              </div>
            </motion.div>
          )}

          {/* Pickup & Delivery Markers */}
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1.5">
              <div className="w-7 h-7 rounded-full bg-navy text-white flex items-center justify-center shadow">
                <MapPin className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">Pickup</p>
                <p className="text-xs font-extrabold text-navy">{pickupCity}</p>
              </div>
            </div>

            {currentCity && locationSharingEnabled && (
              <div className="text-center bg-white px-3 py-1 rounded-xl border border-skybrand/30 shadow-sm">
                <p className="text-[10px] font-bold text-skybrand uppercase">Current Check-In</p>
                <p className="text-xs font-extrabold text-navy">
                  {currentCity} ({pct}%)
                </p>
              </div>
            )}

            <div className="flex items-center gap-1.5 text-right">
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">Destination</p>
                <p className="text-xs font-extrabold text-navy">{deliveryCity}</p>
              </div>
              <div className="w-7 h-7 rounded-full bg-cargo text-white flex items-center justify-center shadow">
                <MapPin className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
