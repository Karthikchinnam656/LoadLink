import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck, Truck, Store } from 'lucide-react';
import { AnimatedLogisticsTheater, SeeHowLoadlinkWorks } from '../components/TruckAnimations';

export default function HowItWorksPage() {
  return (
    <div className="bg-logistics-soft">
      <div className="bg-logistics-hero text-white py-14">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <span className="px-3 py-1 rounded-full bg-white/10 text-cargo text-xs font-extrabold uppercase">
            End-to-End Return Freight Workflow
          </span>
          <h1 className="mt-3 text-4xl font-black">How LOADLINK Works</h1>
          <p className="mt-3 text-skybrand-soft max-w-2xl mx-auto">
            From truck unloading at Guntur to matching a return cargo request and completing a verified delivery.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <AnimatedLogisticsTheater />
        <SeeHowLoadlinkWorks />

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-card">
            <h2 className="text-xl font-black text-navy flex items-center gap-2">
              <Truck className="w-6 h-6 text-skybrand" /> For Truck Owners
            </h2>
            <ol className="mt-4 space-y-3 text-sm text-slate-700">
              {[
                'Register with mobile OTP verification and upload vehicle RC, insurance & permit.',
                'Get Admin verification badge to unlock top marketplace visibility.',
                'Post your upcoming empty return journey (e.g., Guntur → Delhi) with free capacity.',
                'Accept incoming shopkeeper booking requests, load cargo, share live tracking & earn.',
              ].map((s, i) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-navy text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <Link
              to="/register/truck-owner"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy text-white font-bold text-sm"
            >
              Start as Truck Owner <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-card">
            <h2 className="text-xl font-black text-navy flex items-center gap-2">
              <Store className="w-6 h-6 text-cargo" /> For Shopkeepers & Businesses
            </h2>
            <ol className="mt-4 space-y-3 text-sm text-slate-700">
              {[
                'Register your shop/business in 60 seconds with OTP verification.',
                'Search verified return trucks by pickup city, delivery city, weight & date.',
                'Compare route compatibility % and discounted return pricing.',
                'Send booking request, pay 30% advance securely, track live & rate after delivery.',
              ].map((s, i) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-cargo text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <Link
              to="/find-trucks"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cargo text-white font-bold text-sm"
            >
              Find Return Trucks <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="bg-navy text-white rounded-3xl p-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <ShieldCheck className="w-12 h-12 text-cargo shrink-0" />
            <div>
              <h3 className="text-xl font-black">100% Document-Verified Fleet Security</h3>
              <p className="text-sm text-skybrand-soft">
                Private licence and RC files are protected behind role-based admin verification.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
            <CheckCircle2 className="w-5 h-5" /> Zero Fake Listings
          </div>
        </div>
      </div>
    </div>
  );
}
