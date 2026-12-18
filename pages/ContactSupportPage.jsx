import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function ContactSupportPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    category: 'support',
    subject: '',
    description: '',
  });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/misc/support', form);
      setSent(true);
      setForm({ ...form, subject: '', description: '' });
    } catch (err) {
      setError(err.response?.data?.error || 'Could not submit ticket.');
    }
  };

  return (
    <div className="bg-logistics-soft py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-extrabold uppercase tracking-wider text-cargo">Help Desk</span>
          <h1 className="text-3xl sm:text-4xl font-black text-navy mt-1">Contact & Support</h1>
          <p className="text-slate-600 mt-2">
            Submit a booking support query, complaint, or account report directly to the LOADLINK Admin team.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5 bg-navy text-white rounded-3xl p-7 space-y-6">
            <h2 className="text-xl font-black">LOADLINK Operations Desk</h2>
            <div className="space-y-4 text-sm text-skybrand-soft">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cargo shrink-0" />
                <span>Cyber Towers Logistics Hub, Hyderabad & Transport Nagar Desk, New Delhi</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-cargo shrink-0" />
                <span>+91 1800-419-LOAD</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-cargo shrink-0" />
                <span>support@loadlink.in</span>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 text-xs leading-relaxed">
              Every ticket submitted here appears live inside the Admin Portal under Complaints & Support Reports.
            </div>
          </div>

          <div className="md:col-span-7 bg-white rounded-3xl p-7 border border-slate-200 shadow-card">
            {sent && (
              <div className="mb-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" /> Ticket submitted! Our Admin team can now review it.
              </div>
            )}
            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-700 text-sm font-semibold">{error}</div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-skybrand outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-skybrand outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-skybrand outline-none"
                >
                  <option value="support">General Support</option>
                  <option value="complaint">Booking Complaint</option>
                  <option value="dispute">Payment / Price Dispute</option>
                  <option value="fraud">Report Suspicious Account</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="e.g., Need help with booking pickup timing"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-skybrand outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Description</label>
                <textarea
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-skybrand outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-cargo hover:bg-cargo-dark text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 transition"
              >
                <Send className="w-4 h-4" /> Submit Support Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
