import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Calculator,
  CheckCircle2,
  Clock,
  Fuel,
  MapPin,
  PackageCheck,
  Quote,
  Route,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  TrendingUp,
  Truck,
  Warehouse,
} from 'lucide-react';
import api from '../api/client';
import { AnimatedLogisticsTheater, SeeHowLoadlinkWorks } from '../components/TruckAnimations';

export default function HomePage() {
  const [stats, setStats] = useState({
    truckOwners: 1243,
    registeredVehicles: 1684,
    activeReturnJourneys: 345,
    completedMatches: 4822,
    emptyMilesSavedKm: 642500,
    avgSavingsPercent: 34,
  });
  const [featuredJourneys, setFeaturedJourneys] = useState([]);

  // Interactive Smart Route Match Demo state
  const [simPickup, setSimPickup] = useState('Guntur');
  const [simDelivery, setSimDelivery] = useState('Nagpur');
  const [simResult, setSimResult] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    api.get('/misc/stats').then((r) => setStats(r.data)).catch(() => {});
    api
      .get('/journeys/search')
      .then((r) => setFeaturedJourneys((r.data.journeys || []).slice(0, 3)))
      .catch(() => {});
    runSimulator('Guntur', 'Nagpur');
  }, []);

  const runSimulator = async (pickup = simPickup, delivery = simDelivery) => {
    try {
      const { data } = await api.post('/journeys/match-preview', {
        journeyOrigin: 'Guntur',
        journeyDestination: 'Delhi',
        pickupCity: pickup,
        deliveryCity: delivery,
        weightTonnes: 8.5,
        capacityTonnes: 16,
      });
      setSimResult(data.match);
    } catch {
      // Ignore error
    }
  };

  const faqs = [
    {
      q: 'How does LOADLINK make return transport up to 35% cheaper for shopkeepers?',
      a: 'Because the truck owner is already driving back to their home hub (e.g., Guntur back to Delhi) and would otherwise travel empty, they offer competitive return-load pricing to cover fuel and earn extra profit.',
    },
    {
      q: 'How are truck owners and vehicles verified?',
      a: 'Every truck owner completes OTP verification and uploads Registration Certificate (RC), Insurance, Fitness Certificate, Permits, and Driving Licence. A Verified Badge appears only after admin approval.',
    },
    {
      q: 'How does the Smart Route Matching engine work?',
      a: 'Our corridor algorithm projects cargo pickup and delivery cities onto the truck’s actual return route geometry—calculating detour distance, forward direction alignment, capacity fit, and schedule compatibility.',
    },
    {
      q: 'Can shopkeepers track their cargo live?',
      a: 'Yes. Once the truck owner accepts a booking and enables authorized location sharing, the shopkeeper can track live progress, pickup status, and estimated arrival time.',
    },
  ];

  return (
    <div className="bg-logistics-soft">
      {/* 1. HERO SECTION */}
      <section className="bg-logistics-hero text-white relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-skybrand/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cargo/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-extrabold tracking-wider uppercase text-skybrand-soft">
                <Sparkles className="w-4 h-4 text-cargo" />
                Every Return Journey Deserves a Load
              </span>

              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.08]">
                DON&apos;T LET YOUR TRUCK <span className="text-cargo">RETURN EMPTY.</span>
              </h1>

              <p className="mt-4 text-lg sm:text-xl text-skybrand-soft/95 font-medium max-w-xl">
                Connect with return cargo. Earn more. Transport smarter.
              </p>

              <p className="mt-3 text-sm text-slate-300 max-w-xl leading-relaxed">
                Truck delivered goods from Delhi to Guntur? Match instantly with Guntur shopkeepers
                shipping to Hyderabad, Nagpur, or Delhi—turning empty return miles into revenue.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to="/find-trucks"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-cargo hover:bg-cargo-dark text-white font-extrabold text-sm sm:text-base shadow-lg shadow-cargo/30 transition"
                >
                  <span>FIND A TRUCK</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/register/truck-owner"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white text-navy hover:bg-skybrand-light font-extrabold text-sm sm:text-base shadow-lg transition"
                >
                  <Truck className="w-5 h-5 text-skybrand" />
                  <span>LIST YOUR TRUCK</span>
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-white/15">
                <div>
                  <p className="text-2xl font-black text-white">{stats.avgSavingsPercent}%</p>
                  <p className="text-xs text-skybrand-soft">Avg. Freight Savings</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-cargo">{stats.registeredVehicles.toLocaleString()}+</p>
                  <p className="text-xs text-skybrand-soft">Verified Trucks</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white">{stats.completedMatches.toLocaleString()}+</p>
                  <p className="text-xs text-skybrand-soft">Return Loads Matched</p>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Uploaded/Generated IMAGE 1 (Forklift Loading Truck) + Live Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl overflow-hidden border-4 border-white/15 shadow-2xl bg-white">
                <img
                  src="/images/truck-loading-forklift.jpg"
                  alt="Forklift loading cardboard cargo boxes into a large freight truck"
                  className="w-full h-72 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="bg-white/95 backdrop-blur px-4 py-2.5 rounded-2xl shadow-lg">
                    <p className="text-[11px] font-extrabold uppercase text-skybrand">Live Return Corridor</p>
                    <p className="text-sm font-black text-navy">Delhi → Guntur → Delhi</p>
                  </div>
                  <div className="bg-cargo text-white px-4 py-2.5 rounded-2xl shadow-lg">
                    <p className="text-[11px] font-bold uppercase opacity-90">Forklift Bay Loading</p>
                    <p className="text-sm font-black">+₹18,500 Return Load</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ANIMATED TRUCK LOADING, UNLOADING & RETURN JOURNEY THEATER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <AnimatedLogisticsTheater />
      </section>

      {/* 3. SEE HOW LOADLINK WORKS (5-STAGE ANIMATED SEQUENCE) */}
      <div className="mt-14">
        <SeeHowLoadlinkWorks />
      </div>

      {/* 4. TRUCK LOADING & WAREHOUSE MANAGEMENT VISUAL SECTIONS (IMAGE 1 & IMAGE 2) */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Image 1 Feature: Truck Loading Process */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="rounded-3xl overflow-hidden shadow-card border border-slate-200 bg-white">
            <img
              src="/images/truck-loading-forklift.jpg"
              alt="Forklift loading cardboard cargo into large white freight truck"
              className="w-full h-80 object-cover"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-skybrand-light text-skybrand text-xs font-extrabold uppercase">
              <PackageCheck className="w-4 h-4" />
              Truck Loading & Dispatch
            </span>
            <h2 className="mt-3 text-3xl font-black text-navy">
              Seamless Bay-to-Highway Return Loading
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Once a truck owner accepts a return cargo booking, shopkeepers prepare boxed goods for
              rapid forklift loading. Every container space is utilized efficiently so no truck leaves
              the bay empty.
            </p>
            <ul className="mt-5 space-y-3">
              {[
                'Verified truck dimensions & available capacity shown before booking',
                'Digital cargo manifest with package counts and weight checks',
                'Instant pickup confirmation and authorized live GPS route tracking',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm font-semibold text-navy">
                  <CheckCircle2 className="w-5 h-5 text-cargo shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Image 2 Feature: Warehouse & Cargo Preparation */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="order-2 lg:order-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cargo-light text-cargo-dark text-xs font-extrabold uppercase">
              <Warehouse className="w-4 h-4" />
              Warehouse & Cargo Management
            </span>
            <h2 className="mt-3 text-3xl font-black text-navy">
              Organized Warehouse Storage to Verified Cargo Trucks
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Shopkeepers, wholesale traders, and agri-distributors organize boxed inventory on warehouse
              racks and book verified return trucks at up to 35% lower cost than dedicated one-way hires.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <p className="text-sm font-extrabold text-navy">Goods Preparation</p>
                <p className="text-xs text-slate-600 mt-1">
                  Specify package count, weight in tonnes, and cargo category cleanly.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <p className="text-sm font-extrabold text-navy">Secure Escrow & Receipts</p>
                <p className="text-xs text-slate-600 mt-1">
                  Track advance & final payments with instant digital booking receipts.
                </p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 rounded-3xl overflow-hidden shadow-card border border-slate-200 bg-white">
            <img
              src="/images/orange-truck-warehouse.jpg"
              alt="Orange cargo truck inside organized warehouse with storage shelves"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. SMART ROUTE MATCHING ENGINE EXPLANATION + LIVE SIMULATOR */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-cargo text-xs font-extrabold uppercase tracking-wider">
                <Route className="w-4 h-4" />
                Core Innovation
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-black">
                Smart Return-Load Route Matching Engine
              </h2>
              <p className="mt-3 text-skybrand-soft leading-relaxed">
                Suppose a truck travels <strong className="text-white">Delhi → Guntur</strong> and posts its
                empty return journey <strong className="text-cargo">Guntur → Delhi</strong>. LOADLINK calculates
                actual highway corridor projection—not naive state-name matching—to score cargo along the way.
              </p>

              <div className="mt-6 space-y-2.5">
                {[
                  { from: 'Guntur', to: 'Vijayawada', label: 'Guntur → Vijayawada (Short Corridor Hop)' },
                  { from: 'Guntur', to: 'Hyderabad', label: 'Guntur → Hyderabad (Deccan Connector)' },
                  { from: 'Guntur', to: 'Nagpur', label: 'Guntur → Nagpur (Mid-NH44 Corridor)' },
                  { from: 'Guntur', to: 'Delhi', label: 'Guntur → Delhi (Full Return Match)' },
                ].map((opt) => (
                  <button
                    key={opt.to}
                    onClick={() => {
                      setSimPickup(opt.from);
                      setSimDelivery(opt.to);
                      runSimulator(opt.from, opt.to);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-bold flex items-center justify-between transition ${
                      simDelivery === opt.to
                        ? 'bg-cargo border-cargo text-white shadow'
                        : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white text-navy rounded-3xl p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-extrabold uppercase text-skybrand">Truck Return Corridor</p>
                    <h3 className="text-xl font-black text-navy">Guntur → Delhi (16T Available)</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-slate-500">Compatibility</p>
                    <p className="text-3xl font-black text-cargo">
                      {simResult ? `${simResult.compatibilityPercent}%` : '94%'}
                    </p>
                  </div>
                </div>

                {simResult && (
                  <div className="mt-5 space-y-4">
                    <div className="p-4 rounded-2xl bg-skybrand-light flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase">Selected Cargo Route</p>
                        <p className="text-lg font-black text-navy">
                          {simPickup} → {simDelivery}
                        </p>
                        <p className="text-xs font-semibold text-skybrand mt-0.5">{simResult.matchLabel}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                        {simResult.isForwardDirection ? 'Forward Corridor' : 'Detour'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                        <p className="text-[11px] font-bold text-slate-500">Estimated Distance</p>
                        <p className="text-lg font-black text-navy">{simResult.cargoDistanceKm} km</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                        <p className="text-[11px] font-bold text-slate-500">Est. Duration</p>
                        <p className="text-lg font-black text-navy">{simResult.estimatedDurationHours} hrs</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 col-span-2 sm:col-span-1">
                        <p className="text-[11px] font-bold text-slate-500">Additional Detour</p>
                        <p className="text-lg font-black text-emerald-600">{simResult.totalDetourKm} km</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div>
                        <p className="text-xs text-slate-500 font-semibold">Estimated Return Freight</p>
                        <p className="text-2xl font-black text-navy">
                          ₹{simResult.estimatedReturnPrice.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <Link
                        to={`/find-trucks?pickupCity=${encodeURIComponent(simPickup)}&deliveryCity=${encodeURIComponent(simDelivery)}`}
                        className="px-5 py-3 rounded-xl bg-navy hover:bg-navy-light text-white font-bold text-sm transition"
                      >
                        Search This Route
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BENEFITS FOR BOTH PORTALS */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-card">
            <div className="w-12 h-12 rounded-2xl bg-skybrand-light text-navy flex items-center justify-center mb-4">
              <Truck className="w-6 h-6 text-skybrand" />
            </div>
            <h3 className="text-2xl font-black text-navy">Benefits for Truck Owners</h3>
            <p className="text-sm text-slate-600 mt-1">Turn deadhead empty mileage into profitable return trips.</p>
            <ul className="mt-5 space-y-3 text-sm text-slate-700 font-medium">
              <li className="flex items-center gap-2.5"><TrendingUp className="w-4 h-4 text-cargo" /> Earn additional income on every return trip</li>
              <li className="flex items-center gap-2.5"><Fuel className="w-4 h-4 text-cargo" /> Recover diesel, toll, and driver return expenses</li>
              <li className="flex items-center gap-2.5"><ShieldCheck className="w-4 h-4 text-cargo" /> Verified badge builds instant trust with shopkeepers</li>
              <li className="flex items-center gap-2.5"><Calculator className="w-4 h-4 text-cargo" /> Approve final cargo weight, route & agreed price</li>
            </ul>
            <Link
              to="/register/truck-owner"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy text-white font-bold text-sm hover:bg-navy-light transition"
            >
              Register as Truck Owner <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-card">
            <div className="w-12 h-12 rounded-2xl bg-cargo-light text-cargo-dark flex items-center justify-center mb-4">
              <Store className="w-6 h-6 text-cargo" />
            </div>
            <h3 className="text-2xl font-black text-navy">Benefits for Shopkeepers</h3>
            <p className="text-sm text-slate-600 mt-1">Book verified cargo space at return-trip rates.</p>
            <ul className="mt-5 space-y-3 text-sm text-slate-700 font-medium">
              <li className="flex items-center gap-2.5"><BadgeCheck className="w-4 h-4 text-skybrand" /> Save up to 35% vs traditional full-truck bookings</li>
              <li className="flex items-center gap-2.5"><ShieldCheck className="w-4 h-4 text-skybrand" /> Only admin-verified RC & insured trucks get verified badges</li>
              <li className="flex items-center gap-2.5"><MapPin className="w-4 h-4 text-skybrand" /> Real-time authorized delivery tracking & ETA updates</li>
              <li className="flex items-center gap-2.5"><Clock className="w-4 h-4 text-skybrand" /> Fast online booking requests & transparent receipts</li>
            </ul>
            <Link
              to="/register/shopkeeper"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cargo text-white font-bold text-sm hover:bg-cargo-dark transition"
            >
              Register as Shopkeeper <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. AVAILABLE RETURN JOURNEYS PREVIEW */}
      <section className="py-12 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-cargo">Live Marketplace</span>
              <h2 className="text-3xl font-black text-navy mt-1">Available Return Journeys</h2>
            </div>
            <Link to="/find-trucks" className="text-sm font-bold text-skybrand hover:text-navy inline-flex items-center gap-1">
              View All Return Trucks <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredJourneys.map((j) => (
              <div key={j._id} className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50/50 hover:shadow-card transition flex flex-col">
                <div className="relative h-44">
                  <img
                    src={j.vehicle?.photos?.[0] || '/images/truck-loading-forklift.jpg'}
                    alt={j.vehicle?.model}
                    className="w-full h-full object-cover"
                  />
                  {j.vehicle?.verificationStatus === 'verified' && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold shadow">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified
                    </span>
                  )}
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-navy/90 text-white text-xs font-bold">
                    {j.availableCapacityTonnes}T Free
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold text-skybrand uppercase">{j.vehicle?.category}</p>
                    <h3 className="text-lg font-black text-navy mt-1">
                      {j.originCity} → {j.destinationCity}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {j.vehicle?.model} • Reg: {j.vehicle?.maskedRegistration}
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-semibold text-slate-500">Expected Price</p>
                      <p className="text-lg font-black text-navy">₹{j.expectedPrice.toLocaleString('en-IN')}</p>
                    </div>
                    <Link
                      to={`/trucks/${j._id}`}
                      className="px-4 py-2 rounded-xl bg-cargo hover:bg-cargo-dark text-white text-xs font-bold transition"
                    >
                      Book / Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS & FAQ */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-skybrand">Trusted Across Corridors</span>
            <h2 className="text-3xl font-black text-navy">Customer Stories</h2>
            {[
              {
                name: 'Rajesh Sharma, Fleet Owner (Delhi)',
                text: 'After unloading in Guntur, I used to drive back empty to Nagpur or Delhi. With LOADLINK I earned ₹18,500 on my return leg.',
              },
              {
                name: 'Kiran Kumar, Agro Shopkeeper (Guntur)',
                text: 'We shipped 8.5 tonnes of spice cartons to Nagpur for 34% less than standard transport quotes, with live highway tracking.',
              },
            ].map((t) => (
              <div key={t.name} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-1 text-cargo mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-cargo" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 italic">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-3 text-xs font-extrabold text-navy flex items-center gap-1.5">
                  <Quote className="w-3.5 h-3.5 text-skybrand" /> {t.name}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-extrabold uppercase tracking-wider text-cargo">Frequently Asked Questions</span>
            <h2 className="text-3xl font-black text-navy mt-1 mb-5">Everything You Need to Know</h2>
            <div className="space-y-3">
              {faqs.map((f, idx) => (
                <div key={f.q} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full text-left px-5 py-4 font-bold text-navy text-sm sm:text-base flex items-center justify-between"
                  >
                    <span>{f.q}</span>
                    <span className="text-cargo text-xl font-black">{openFaq === idx ? '−' : '+'}</span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {f.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
