import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, FileUp, ShieldCheck, Truck } from 'lucide-react';
import api from '../api/client';

export default function AddVehiclePage() {
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({
    registrationNumber: '',
    category: 'Container Truck (32ft MXL)',
    model: '',
    capacityTonnes: '14',
  });
  const [photos, setPhotos] = useState([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState('');
  const [docType, setDocType] = useState('rc');
  const [docFile, setDocFile] = useState(null);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const loadVehicles = async () => {
    const { data } = await api.get('/vehicles/mine');
    const list = data.vehicles || [];
    setVehicles(list);
    if (!selectedVehicleId && list.length > 0) {
      setSelectedVehicleId(list[0]._id);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const handleAddVehicle = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      Array.from(photos).forEach((f) => fd.append('photos', f));
      const { data } = await api.post('/vehicles', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMsg(`Vehicle ${data.vehicle.registrationNumber} added! Upload RC/Insurance below for Admin verification.`);
      setSelectedVehicleId(data.vehicle._id);
      setForm({ registrationNumber: '', category: 'Container Truck (32ft MXL)', model: '', capacityTonnes: '14' });
      loadVehicles();
    } catch (err) {
      setError(err.response?.data?.error || 'Could not add vehicle.');
    }
  };

  const handleUploadDoc = async (e) => {
    e.preventDefault();
    if (!selectedVehicleId || !docFile) {
      setError('Select a vehicle and document file first.');
      return;
    }
    setError('');
    setMsg('');
    try {
      const fd = new FormData();
      fd.append('docType', docType);
      fd.append('document', docFile);
      await api.post(`/vehicles/${selectedVehicleId}/documents`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMsg(`Uploaded ${docType.toUpperCase()} document securely for Admin verification.`);
      setDocFile(null);
      loadVehicles();
    } catch (err) {
      setError(err.response?.data?.error || 'Document upload failed.');
    }
  };

  return (
    <div className="bg-logistics-soft py-10 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link to="/owner/dashboard" className="inline-flex items-center gap-1.5 text-sm font-bold text-skybrand">
          <ArrowLeft className="w-4 h-4" /> Back to Truck Owner Dashboard
        </Link>

        {msg && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" /> {msg}
          </div>
        )}
        {error && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-bold">
            {error}
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Form 1: Register Vehicle */}
          <form onSubmit={handleAddVehicle} className="bg-white rounded-3xl p-7 border border-slate-200 shadow-card space-y-4">
            <h1 className="text-xl font-black text-navy flex items-center gap-2">
              <Truck className="w-6 h-6 text-cargo" /> Add New Vehicle
            </h1>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Vehicle Registration Number *</label>
              <input
                type="text"
                required
                value={form.registrationNumber}
                onChange={(e) => setForm({ ...form, registrationNumber: e.target.value })}
                placeholder="e.g., AP07TR4455"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm uppercase outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Truck Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
              >
                <option>Container Truck (32ft MXL)</option>
                <option>Closed Body Cargo Truck</option>
                <option>Open Body 10-Wheeler</option>
                <option>Light Commercial Vehicle (LCV)</option>
                <option>Refrigerated Reefer Truck</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Truck Model *</label>
                <input
                  type="text"
                  required
                  value={form.model}
                  onChange={(e) => setForm({ ...form, model: e.target.value })}
                  placeholder="Tata Prima / Eicher"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Capacity (Tonnes) *</label>
                <input
                  type="number"
                  step="0.5"
                  min="1"
                  required
                  value={form.capacityTonnes}
                  onChange={(e) => setForm({ ...form, capacityTonnes: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Vehicle Photos</label>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => setPhotos(e.target.files)}
                className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-skybrand-light file:text-navy file:font-bold"
              />
            </div>

            <button type="submit" className="w-full py-3 rounded-xl bg-navy text-white font-extrabold text-sm">
              Register Vehicle
            </button>
          </form>

          {/* Form 2: Secure Private Document Upload */}
          <form onSubmit={handleUploadDoc} className="bg-white rounded-3xl p-7 border border-slate-200 shadow-card space-y-4">
            <h2 className="text-xl font-black text-navy flex items-center gap-2">
              <FileUp className="w-6 h-6 text-skybrand" /> Secure Compliance Documents
            </h2>
            <p className="text-xs text-slate-600">
              Upload RC, Insurance, Fitness Certificate, National Permit, or Driving Licence. Stored privately for Admin verification only.
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Select Vehicle *</label>
              <select
                value={selectedVehicleId}
                onChange={(e) => setSelectedVehicleId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
              >
                {vehicles.map((v) => (
                  <option key={v._id} value={v._id}>
                    {v.registrationNumber} — {v.model} ({v.verificationStatus})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Document Type *</label>
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
              >
                <option value="rc">Registration Certificate (RC)</option>
                <option value="insurance">Vehicle Insurance Policy</option>
                <option value="fitness">Fitness Certificate</option>
                <option value="permit">State / National Permit</option>
                <option value="driving_licence">Driving Licence</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Document File (PDF / JPG / PNG) *</label>
              <input
                type="file"
                accept=".pdf,image/*"
                onChange={(e) => setDocFile(e.target.files?.[0] || null)}
                className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-cargo-light file:text-cargo-dark file:font-bold"
              />
            </div>

            <button
              type="submit"
              disabled={vehicles.length === 0}
              className="w-full py-3 rounded-xl bg-cargo hover:bg-cargo-dark text-white font-extrabold text-sm disabled:opacity-50"
            >
              Upload Securely for Verification
            </button>

            <div className="pt-2 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Verified badge unlocks automatically once Admin approves your vehicle documents.</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
