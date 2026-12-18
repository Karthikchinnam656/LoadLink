import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import LoadLinkLogo from './LoadLinkLogo';

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-slate-300 border-t border-navy-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <LoadLinkLogo light size="md" />
            <p className="mt-4 text-sm text-slate-300/90 leading-relaxed">
              Every Return Journey Deserves a Load. Connecting empty return trucks with shopkeepers and
              businesses across India for smarter, greener, and affordable cargo transport.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold bg-white/10 px-3 py-1.5 rounded-full text-skybrand-soft">
              <ShieldCheck className="w-4 h-4 text-cargo" />
              Verified Vehicles & Smart Route Matching
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Marketplace</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/find-trucks" className="hover:text-cargo transition">Find Return Trucks</Link></li>
              <li><Link to="/how-it-works" className="hover:text-cargo transition">See How LOADLINK Works</Link></li>
              <li><Link to="/about" className="hover:text-cargo transition">About LOADLINK</Link></li>
              <li><Link to="/contact" className="hover:text-cargo transition">Contact & Support</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">User Portals</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/login" className="hover:text-cargo transition">Portal Login (Owner / Shop / Admin)</Link></li>
              <li><Link to="/register/truck-owner" className="hover:text-cargo transition">Truck Owner Registration</Link></li>
              <li><Link to="/register/shopkeeper" className="hover:text-cargo transition">Shopkeeper Registration</Link></li>
              <li><Link to="/bookings" className="hover:text-cargo transition">Manage Bookings & Payments</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Logistics Support</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cargo shrink-0 mt-0.5" />
                <span>National Freight Corridor Desk, Hyderabad & New Delhi, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cargo shrink-0" />
                <span>+91 1800-419-LOAD (Toll-Free Demo)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cargo shrink-0" />
                <span>support@loadlink.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} LOADLINK Logistics Marketplace. All rights reserved.</p>
          <p>Primary Corridors: Delhi • Guntur • Vijayawada • Hyderabad • Nagpur • Mumbai • Bengaluru</p>
        </div>
      </div>
    </footer>
  );
}
