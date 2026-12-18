import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, Truck } from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function TruckOwnerRegisterPage() {
  const { setSession } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    password: '',
    residentialAddress: '',
    drivingLicenceNumber: '',
  });
  const [profilePhoto, setProfilePhoto] = useState(null);

  // OTP state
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

      const { data } = await api.post('/auth/register/truck-owner', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSession(data.token, data.user, data.profile);
      navigate('/owner/add-vehicle');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-logistics-soft py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-card border border-slate-200 overflow-hidden">
        <div className="bg-navy text-white px-8 py-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-cargo">
              Truck Owner Portal
            </span>
            <h1 className="text-2xl font-black mt-1">Truck Owner Registration</h1>
            <p className="text-xs text-skybrand-soft mt-1">
              Step 1: Owner account & OTP verification • Step 2: Add truck & RC/insurance documents
            </p>
          </div>
          <Truck className="w-10 h-10 text-cargo hidden sm:block" />
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
              {error}
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Ramesh Yadav"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-skybrand outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Email Address *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="ramesh@fleet.in"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-skybrand outline-none"
              />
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
                  className="w-full py-2.5 px-3 rounded-xl bg-navy text-white text-xs font-bold hover:bg-navy-light"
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
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Driving Licence Number (Kept Private)
              </label>
              <input
                type="text"
                value={form.drivingLicenceNumber}
                onChange={(e) => setForm({ ...form, drivingLicenceNumber: e.target.value })}
                placeholder="e.g., DL04-2019-0011223"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Residential Address *</label>
            <input
              type="text"
              required
              value={form.residentialAddress}
              onChange={(e) => setForm({ ...form, residentialAddress: e.target.value })}
              placeholder="Transport Nagar / Street / City / State"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Profile Photo (Optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setProfilePhoto(e.target.files?.[0] || null)}
              className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-skybrand-light file:text-navy file:font-bold"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-skybrand shrink-0" />
            <span>Sensitive licence details are never shown publicly on truck search listings.</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-cargo hover:bg-cargo-dark text-white font-extrabold text-sm shadow transition"
          >
            {loading ? 'Creating Truck Owner Account...' : 'Create Account & Add Vehicle →'}
          </button>

          <p className="text-center text-xs text-slate-500">
            Already registered?{' '}
            <Link to="/login" className="font-bold text-skybrand hover:text-navy">
              Login to Truck Owner Portal
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
