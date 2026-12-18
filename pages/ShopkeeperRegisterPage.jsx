import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Store } from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function ShopkeeperRegisterPage() {
  const { setSession } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    shopName: '',
    ownerName: '',
    mobile: '',
    email: '',
    password: '',
    shopAddress: '',
    businessCategory: 'Agricultural & Spice Goods',
  });
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [otpInput, setOtpInput] = useState('');
  const [demoOtpHint, setDemoOtpHint] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const sendOtp = async () => {
    setError('');
    try {
      const { data } = await api.post('/auth/send-otp', { mobile: form.mobile });
      setDemoOtpHint(data.demoOtp);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not send OTP.');
    }
  };

  const verifyOtp = async () => {
    setError('');
    try {
      await api.post('/auth/verify-otp', { mobile: form.mobile, otp: otpInput });
      setOtpVerified(true);
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid OTP.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append('otpVerified', String(otpVerified));
      if (profilePhoto) fd.append('profilePhoto', profilePhoto);

      const { data } = await api.post('/auth/register/shopkeeper', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSession(data.token, data.user, data.profile);
      navigate('/shopkeeper/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-logistics-soft py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-card border border-slate-200 overflow-hidden">
        <div className="bg-gradient-to-r from-navy to-skybrand text-white px-8 py-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-cargo-light">
              Shopkeeper & Business Portal
            </span>
            <h1 className="text-2xl font-black mt-1">Shopkeeper Registration</h1>
            <p className="text-xs text-skybrand-soft mt-1">
              Book verified return-load trucks & save up to 35% on city-to-city cargo shipping
            </p>
          </div>
          <Store className="w-10 h-10 text-white hidden sm:block" />
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
              {error}
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Shop / Business Name *</label>
              <input
                type="text"
                required
                value={form.shopName}
                onChange={(e) => setForm({ ...form, shopName: e.target.value })}
                placeholder="e.g., Annapurna Traders"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Owner Name *</label>
              <input
                type="text"
                required
                value={form.ownerName}
                onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                placeholder="Full Name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Email Address *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="shop@business.in"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Business Category *</label>
              <select
                value={form.businessCategory}
                onChange={(e) => setForm({ ...form, businessCategory: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
              >
                <option>Agricultural &amp; Spice Goods</option>
                <option>Textiles &amp; Garments</option>
                <option>Electronics &amp; Appliances</option>
                <option>FMCG &amp; Packaged Foods</option>
                <option>Hardware &amp; Building Material</option>
                <option>Pharma &amp; Medical Supplies</option>
              </select>
            </div>
          </div>

          {/* Mobile + OTP */}
          <div className="p-4 rounded-2xl bg-skybrand-light/70 border border-skybrand/20 space-y-3">
            <div className="grid sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-6">
                <label className="block text-xs font-bold text-navy mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  value={form.mobile}
                  onChange={(e) => {
                    setForm({ ...form, mobile: e.target.value });
                    setOtpVerified(false);
                  }}
                  placeholder="10-digit mobile number"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm outline-none"
                />
              </div>
              <div className="sm:col-span-3">
                <button
                  type="button"
                  onClick={sendOtp}
                  className="w-full py-2.5 px-3 rounded-xl bg-navy text-white text-xs font-bold"
                >
                  Send OTP
                </button>
              </div>
              <div className="sm:col-span-3">
                {otpVerified ? (
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-extrabold text-xs py-2">
                    <CheckCircle2 className="w-4 h-4" /> OTP Verified
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-500 font-semibold">
                    {demoOtpHint ? `Demo OTP: ${demoOtpHint}` : 'Verify via OTP'}
                  </span>
                )}
              </div>
            </div>

            {!otpVerified && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder="Enter OTP (or 123456)"
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none"
                />
                <button
                  type="button"
                  onClick={verifyOtp}
                  className="px-4 py-2 rounded-xl bg-cargo text-white text-xs font-bold"
                >
                  Verify OTP
                </button>
              </div>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Password *</label>
              <input
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Shop Photo / Logo</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setProfilePhoto(e.target.files?.[0] || null)}
                className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-skybrand-light file:text-navy file:font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Shop / Warehouse Address *</label>
            <input
              type="text"
              required
              value={form.shopAddress}
              onChange={(e) => setForm({ ...form, shopAddress: e.target.value })}
              placeholder="Market Yard / Shop No. / City / State"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-navy hover:bg-navy-light text-white font-extrabold text-sm shadow transition"
          >
            {loading ? 'Creating Shopkeeper Account...' : 'Create Shopkeeper Account →'}
          </button>

          <p className="text-center text-xs text-slate-500">
            Already have a shopkeeper account?{' '}
            <Link to="/login" className="font-bold text-skybrand hover:text-navy">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
