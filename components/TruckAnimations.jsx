import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Package, Sparkles, Truck, TrendingUp, Warehouse } from 'lucide-react';

/**
 * Interactive & looping animated logistics showcase:
 * - Loading Scene (Forklift picks up boxes -> loads truck -> truck departs to highway)
 * - Unloading Scene (Truck arrives -> unloads boxes to warehouse -> empty truck ready for return)
 * - Return Journey Highway Transformation (EMPTY -> RETURN LOAD -> BOOKED -> EARNING)
 */
export function AnimatedLogisticsTheater() {
  const prefersReduced = useReducedMotion();
  const [mode, setMode] = useState('loading'); // 'loading' | 'unloading' | 'highway'
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (prefersReduced) return undefined;
    const timer = setInterval(() => {
      setPhase((p) => (p + 1) % 4);
    }, 2200);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  const loadingLabels = [
    '1. Freight truck docks at warehouse bay',
    '2. Forklift lifts palletized cardboard boxes',
    '3. Boxes loaded cleanly into cargo container',
    '4. Truck fully loaded & enters highway corridor',
  ];

  const unloadingLabels = [
    '1. Loaded truck arrives at Guntur destination',
    '2. Forklift unloads goods onto warehouse bay',
    '3. Cargo organized on warehouse storage racks',
    '4. Truck is now empty & ready for a return load',
  ];

  const highwayLabels = [
    'EMPTY TRUCK — Returning from Delhi → Guntur',
    'AVAILABLE RETURN LOAD — Listed on LOADLINK',
    'BOOKED TRUCK — Matched 96% with Guntur → Nagpur',
    'EARNING JOURNEY — Extra ₹18,500 Return Revenue!',
  ];

  const activeLabels =
    mode === 'loading' ? loadingLabels : mode === 'unloading' ? unloadingLabels : highwayLabels;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
      {/* Top Mode Switcher */}
      <div className="bg-navy px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-white">
          <span className="w-2.5 h-2.5 rounded-full bg-cargo animate-pulse" />
          <span className="text-sm font-bold tracking-wide">
            LIVE ANIMATED LOGISTICS SIMULATION
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 bg-white/10 p-1 rounded-xl">
          {[
            { id: 'loading', label: 'Truck Loading' },
            { id: 'unloading', label: 'Truck Unloading' },
            { id: 'highway', label: 'Return Journey' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setMode(tab.id);
                setPhase(0);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                mode === tab.id
                  ? 'bg-cargo text-white shadow'
                  : 'text-skybrand-soft hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stage Canvas */}
      <div className="relative h-72 sm:h-80 bg-gradient-to-b from-skybrand-light via-white to-slate-100 overflow-hidden p-5">
        {/* Subtle Cloud / Sky Decorations */}
        <div className="absolute top-5 left-10 w-24 h-6 bg-white/80 rounded-full blur-[1px]" />
        <div className="absolute top-10 right-16 w-32 h-7 bg-white/70 rounded-full blur-[1px]" />

        {/* Warehouse Building Silhouette (for loading & unloading) */}
        {mode !== 'highway' && (
          <div className="absolute left-4 sm:left-8 bottom-16 w-40 sm:w-52 h-40 bg-white border-2 border-navy/15 rounded-t-2xl shadow-sm p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
              <span className="text-[10px] font-extrabold text-navy uppercase tracking-wider">
                {mode === 'loading' ? 'Origin Bay' : 'Guntur Hub'}
              </span>
              <Warehouse className="w-4 h-4 text-skybrand" />
            </div>
            {/* Storage Shelves */}
            <div className="space-y-2 my-auto">
              {[0, 1].map((row) => (
                <div key={row} className="h-2 bg-navy/10 rounded flex items-center gap-1.5 px-1">
                  <div className="w-5 h-4 -mt-3 rounded-sm bg-cargo/90 border border-cargo-dark/30" />
                  <div className="w-5 h-4 -mt-3 rounded-sm bg-amber-500/80 border border-amber-700/20" />
                  {mode === 'unloading' && phase >= 2 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-4 -mt-3 rounded-sm bg-emerald-500 border border-emerald-700/20"
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="text-[10px] font-semibold text-slate-500">
              {mode === 'loading' ? 'Dispatch Ready' : 'Receiving Dock'}
            </div>
          </div>
        )}

        {/* Animated Forklift (Loading / Unloading) */}
        {mode !== 'highway' && (
          <motion.div
            animate={
              prefersReduced
                ? { x: 160 }
                : mode === 'loading'
                ? {
                    x: phase === 0 ? 110 : phase === 1 ? 145 : phase === 2 ? 230 : 120,
                  }
                : {
                    x: phase === 0 ? 120 : phase === 1 ? 230 : phase === 2 ? 140 : 110,
                  }
            }
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            className="absolute bottom-16 left-6 z-20"
          >
            <svg width="84" height="64" viewBox="0 0 84 64" fill="none" aria-hidden="true">
              {/* Forklift Body */}
              <rect x="6" y="28" width="34" height="22" rx="4" fill="#F28C28" />
              <path d="M12 12H30L36 28H10L12 12Z" stroke="#12345A" strokeWidth="3" fill="#EBF6FC" />
              {/* Mast */}
              <rect x="44" y="8" width="4" height="44" rx="1.5" fill="#12345A" />
              {/* Forks */}
              <rect x="48" y="42" width="26" height="3.5" rx="1.5" fill="#12345A" />
              {/* Moving Cardboard Box on Fork */}
              {((mode === 'loading' && (phase === 1 || phase === 2)) ||
                (mode === 'unloading' && (phase === 1 || phase === 2))) && (
                <g>
                  <rect x="50" y="24" width="20" height="17" rx="2" fill="#D97706" stroke="#92400E" strokeWidth="1.5" />
                  <line x1="50" y1="31" x2="70" y2="31" stroke="#FDE68A" strokeWidth="2" />
                </g>
              )}
              {/* Wheels */}
              <circle cx="15" cy="53" r="6.5" fill="#12345A" />
              <circle cx="15" cy="53" r="2.5" fill="#FFFFFF" />
              <circle cx="35" cy="53" r="6.5" fill="#12345A" />
              <circle cx="35" cy="53" r="2.5" fill="#FFFFFF" />
            </svg>
          </motion.div>
        )}

        {/* Animated Freight Truck (All 3 modes) */}
        <motion.div
          animate={
            prefersReduced
              ? { x: 240 }
              : mode === 'loading'
              ? { x: phase === 3 ? 520 : 260 }
              : mode === 'unloading'
              ? { x: phase === 0 ? 420 : phase === 3 ? 520 : 260 }
              : { x: phase === 0 ? 40 : phase === 1 ? 150 : phase === 2 ? 270 : 390 }
          }
          transition={{ duration: 1.0, ease: 'easeInOut' }}
          className="absolute bottom-16 left-4 z-10"
        >
          <div className="relative">
            {/* Status Pill Floating Above Truck */}
            <div className="mb-1.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold shadow-sm bg-navy text-white">
              {mode === 'highway' && phase === 0 && <span className="text-amber-300">EMPTY TRUCK</span>}
              {mode === 'highway' && phase === 1 && <span className="text-skybrand-soft">RETURN LOAD LISTED</span>}
              {mode === 'highway' && phase === 2 && <span className="text-cargo">BOOKED CARGO</span>}
              {mode === 'highway' && phase === 3 && <span className="text-emerald-300">EARNING +₹18,500</span>}
              {mode === 'loading' && (
                <span>{phase >= 2 ? 'LOADED (100%)' : 'LOADING BAY'}</span>
              )}
              {mode === 'unloading' && (
                <span>{phase >= 3 ? 'EMPTY — READY FOR RETURN' : 'UNLOADING CARGO'}</span>
              )}
            </div>

            <svg width="196" height="84" viewBox="0 0 196 84" fill="none" aria-hidden="true">
              {/* Cargo Container */}
              <rect x="4" y="10" width="124" height="54" rx="6" fill="#FFFFFF" stroke="#12345A" strokeWidth="3" />
              {/* Interior Cargo Boxes */}
              {((mode === 'loading' && phase >= 2) ||
                (mode === 'unloading' && phase < 3) ||
                (mode === 'highway' && phase >= 2)) && (
                <g>
                  <rect x="14" y="34" width="24" height="22" rx="2" fill="#F28C28" />
                  <rect x="41" y="34" width="24" height="22" rx="2" fill="#D97706" />
                  <rect x="68" y="34" width="24" height="22" rx="2" fill="#F28C28" />
                  <rect x="95" y="34" width="24" height="22" rx="2" fill="#2999D6" />
                  <rect x="24" y="16" width="24" height="16" rx="2" fill="#FBBF24" />
                  <rect x="52" y="16" width="24" height="16" rx="2" fill="#2999D6" />
                </g>
              )}
              {/* Brand Stripe */}
              <rect x="8" y="54" width="116" height="6" rx="2" fill="#2999D6" />
              {/* Truck Cab */}
              <path
                d="M132 22H166C174 22 181 27 184 35L188 49V64H132V22Z"
                fill="#12345A"
              />
              <path d="M139 28H163C168 28 172 31 174 36L176 42H139V28Z" fill="#EBF6FC" />
              <rect x="178" y="52" width="10" height="5" rx="1.5" fill="#F28C28" />
              {/* Wheels */}
              <circle cx="34" cy="68" r="10" fill="#12345A" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="34" cy="68" r="4" fill="#F28C28" />
              <circle cx="102" cy="68" r="10" fill="#12345A" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="102" cy="68" r="4" fill="#F28C28" />
              <circle cx="164" cy="68" r="10" fill="#12345A" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="164" cy="68" r="4" fill="#F28C28" />
            </svg>
          </div>
        </motion.div>

        {/* Moving Route Line in Highway Mode */}
        {mode === 'highway' && (
          <div className="absolute top-12 left-8 right-8 flex items-center justify-between">
            {['EMPTY TRUCK', 'RETURN LOAD', 'BOOKED TRUCK', 'EARNING JOURNEY'].map((step, i) => (
              <div key={step} className="flex flex-col items-center z-10">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold border-2 transition-all ${
                    i <= phase
                      ? 'bg-cargo text-white border-white shadow-md scale-110'
                      : 'bg-white text-slate-400 border-slate-300'
                  }`}
                >
                  {i + 1}
                </div>
                <span
                  className={`mt-1.5 text-[10px] sm:text-xs font-bold text-center ${
                    i <= phase ? 'text-navy' : 'text-slate-400'
                  }`}
                >
                  {step}
                </span>
              </div>
            ))}
            <div className="absolute top-4 left-6 right-6 h-1 bg-slate-200 -z-0">
              <motion.div
                className="h-full bg-gradient-to-r from-skybrand to-cargo"
                animate={{ width: `${(phase / 3) * 100}%` }}
                transition={{ duration: 0.6 }}
              />
            </div>
          </div>
        )}

        {/* Highway Road Surface */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-slate-800 border-t-4 border-cargo/80 flex items-center">
          <div className="w-full h-1.5 bg-highway-stripe animate-highway-stripe opacity-80" />
        </div>
      </div>

      {/* Live Step Caption Bar */}
      <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${mode}-${phase}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="flex items-center gap-2 text-sm font-bold text-navy"
          >
            <Sparkles className="w-4 h-4 text-cargo shrink-0" />
            <span>{activeLabels[phase]}</span>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-1.5">
          {[0, 1, 2, 3].map((dot) => (
            <button
              key={dot}
              onClick={() => setPhase(dot)}
              className={`h-2 rounded-full transition-all ${
                phase === dot ? 'w-6 bg-cargo' : 'w-2 bg-slate-300'
              }`}
              aria-label={`Step ${dot + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Recommended Homepage Section: "See How LOADLINK Works" 5-stage animated sequence
 */
export function SeeHowLoadlinkWorks() {
  const prefersReduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  const stages = [
    {
      title: 'Truck arrives',
      subtitle: 'Reaches Destination',
      desc: 'A freight truck completes its outbound trip from Delhi and arrives in Guntur.',
      icon: Truck,
      badge: 'Stage 01',
    },
    {
      title: 'Cargo unloaded',
      subtitle: 'Forklift Unloads Goods',
      desc: 'Warehouse crew & forklifts unload outbound cargo, leaving the container empty.',
      icon: Warehouse,
      badge: 'Stage 02',
    },
    {
      title: 'Return load found',
      subtitle: 'Smart Route Match',
      desc: 'LOADLINK matches a Guntur shopkeeper shipping goods toward Nagpur or Delhi.',
      icon: Sparkles,
      badge: 'Stage 03',
    },
    {
      title: 'New cargo loaded',
      subtitle: 'Boxed Cargo Secured',
      desc: 'Return cargo is loaded efficiently into the otherwise empty freight truck.',
      icon: Package,
      badge: 'Stage 04',
    },
    {
      title: 'Truck earns again',
      subtitle: 'Profitable Return Trip',
      desc: 'The truck departs with paying cargo while the shopkeeper saves up to 35%.',
      icon: TrendingUp,
      badge: 'Stage 05',
    },
  ];

  useEffect(() => {
    if (prefersReduced) return undefined;
    const t = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % stages.length);
    }, 2600);
    return () => clearInterval(t);
  }, [prefersReduced, stages.length]);

  return (
    <section className="py-16 bg-gradient-to-b from-white to-skybrand-light/50 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cargo-light text-cargo-dark text-xs font-extrabold uppercase tracking-wider">
            Animated Sequence
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black text-navy">
            See How <span className="text-skybrand">LOAD</span>
            <span className="text-cargo">LINK</span> Works
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            Watch how every empty return journey transforms into a high-value logistics match in 5 continuous steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {stages.map((st, idx) => {
            const Icon = st.icon;
            const isActive = idx === activeStep;
            return (
              <motion.button
                key={st.title}
                onClick={() => setActiveStep(idx)}
                whileHover={{ y: -4 }}
                className={`text-left p-5 rounded-2xl border transition-all relative overflow-hidden ${
                  isActive
                    ? 'bg-navy text-white border-navy shadow-glow'
                    : 'bg-white text-navy border-slate-200 hover:border-skybrand/50'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                      isActive ? 'bg-cargo text-white' : 'bg-skybrand-light text-skybrand'
                    }`}
                  >
                    {st.badge}
                  </span>
                  {idx < stages.length - 1 && (
                    <ArrowRight
                      className={`hidden md:block w-4 h-4 ${
                        isActive ? 'text-cargo' : 'text-slate-300'
                      }`}
                    />
                  )}
                </div>

                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${
                    isActive ? 'bg-white/15 text-cargo' : 'bg-skybrand-light text-navy'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="font-extrabold text-base">{st.title}</h3>
                <p
                  className={`text-xs font-semibold mt-0.5 ${
                    isActive ? 'text-skybrand-soft' : 'text-skybrand'
                  }`}
                >
                  {st.subtitle}
                </p>
                <p
                  className={`text-xs mt-2 leading-relaxed ${
                    isActive ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {st.desc}
                </p>

                {isActive && (
                  <motion.div
                    layoutId="howWorksIndicator"
                    className="mt-3 pt-2 border-t border-white/15 flex items-center gap-1.5 text-[11px] font-bold text-emerald-300"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Active Stage
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
