import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, ShieldCheck, TrendingUp, Truck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-logistics-soft py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="bg-logistics-hero text-white rounded-3xl p-8 sm:p-12 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-cargo">About LOADLINK</span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-black">
              Solving India&apos;s Empty Return Truck Crisis
            </h1>
            <p className="mt-4 text-skybrand-soft leading-relaxed text-sm sm:text-base">
              Millions of highway freight kilometres are driven empty every month after trucks unload at
              their destination. LOADLINK bridges the gap between returning trucks and local shopkeepers
              who need dependable, affordable cargo transport.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border-2 border-white/20">
            <img
              src="/images/orange-truck-warehouse.jpg"
              alt="LOADLINK warehouse logistics"
              className="w-full h-64 object-cover"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: TrendingUp,
              title: 'Higher Trucker Margins',
              desc: 'Truck owners offset return fuel & toll costs and generate extra profit per trip.',
            },
            {
              icon: Leaf,
              title: 'Lower Carbon Emissions',
              desc: 'Utilizing existing return trips cuts redundant highway diesel consumption.',
            },
            {
              icon: ShieldCheck,
              title: 'Verified Trust Network',
              desc: 'Admin-verified RC, insurance, fitness certificates, and transparent booking receipts.',
            },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-skybrand-light text-navy flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-cargo" />
                </div>
                <h3 className="text-lg font-black text-navy">{c.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{c.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Truck className="w-8 h-8 text-skybrand" />
            <div>
              <h3 className="text-lg font-black text-navy">Ready to join the LOADLINK corridor?</h3>
              <p className="text-sm text-slate-600">Create a Truck Owner or Shopkeeper account in seconds.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link to="/find-trucks" className="px-5 py-2.5 rounded-xl bg-navy text-white font-bold text-sm">
              Find Trucks
            </Link>
            <Link to="/login" className="px-5 py-2.5 rounded-xl bg-cargo text-white font-bold text-sm">
              Portal Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
