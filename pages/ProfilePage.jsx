import React, { useState } from 'react';
import { CheckCircle2, UserCheck } from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, profile, refreshMe } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [address, setAddress] = useState(user?.address || '');
  const [shopName, setShopName] = useState(profile?.shopName || '');
  const [businessCategory, setBusinessCategory] = useState(profile?.businessCategory || '');
  const [drivingLicenceNumber, setDrivingLicenceNumber] = useState(profile?.drivingLicenceNumber || '');
  const [saved, setSaved] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    await api.put('/auth/profile', {
      name,
      address,
      shopName,
      businessCategory,
      drivingLicenceNumber,
    });
    await refreshMe();
    setSaved(true);
  };

  return (
    <div className="bg-logistics-soft min-h-screen py-10">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-card space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-navy text-white flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-cargo" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-navy">Profile Management</h1>
              <p className="text-xs text-slate-500 uppercase font-bold">
                Role: {user?.role?.replace('_', ' ')} • {user?.email}
              </p>
            </div>
          </div>

          {saved && (
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Profile updated successfully!
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            {user?.role === 'shopkeeper' && (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Shop Name</label>
                  <input
                    type="text"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Business Category</label>
                  <input
                    type="text"
                    value={businessCategory}
                    onChange={(e) => setBusinessCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </>
            )}

            {user?.role === 'truck_owner' && (
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Driving Licence Number (Private)
                </label>
                <input
                  type="text"
                  value={drivingLicenceNumber}
                  onChange={(e) => setDrivingLicenceNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-navy text-white font-extrabold text-sm hover:bg-navy-light"
            >
              Save Profile Changes
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
