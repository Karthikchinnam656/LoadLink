import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, FileText, ShieldCheck, XCircle } from 'lucide-react';
import api from '../api/client';

export default function AdminVerificationPage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadQueue = async () => {
    try {
      const { data } = await api.get('/admin/verifications');
      setVehicles(data.vehicles || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQueue();
  }, []);

  const verifyVehicle = async (id, status) => {
    await api.patch(`/admin/vehicles/${id}/verify`, {
      status,
      verificationNotes:
        status === 'verified' ? 'RC, Insurance & Permits approved by LOADLINK Admin.' : 'Document mismatch.',
    });
    loadQueue();
  };

  const verifyDoc = async (docId, status) => {
    await api.patch(`/admin/documents/${docId}/verify`, { status });
    loadQueue();
  };

  return (
    <div className="bg-logistics-soft min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link to="/admin/dashboard" className="inline-flex items-center gap-1.5 text-sm font-bold text-skybrand">
          <ArrowLeft className="w-4 h-4" /> Back to Admin Dashboard
        </Link>

        <div>
          <span className="text-xs font-extrabold uppercase text-cargo">Compliance Verification</span>
          <h1 className="text-3xl font-black text-navy">Vehicle &amp; Document Verification Queue</h1>
        </div>

        {loading ? (
          <div className="py-12 text-center text-slate-500">Loading verification queue...</div>
        ) : (
          <div className="space-y-5">
            {vehicles.map((v) => (
              <div key={v._id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={v.photos?.[0] || '/images/truck-loading-forklift.jpg'}
                      alt={v.model}
                      className="w-20 h-16 rounded-2xl object-cover"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-black text-navy">
                          {v.registrationNumber} — {v.model}
                        </h2>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase ${
                            v.verificationStatus === 'verified'
                              ? 'bg-emerald-100 text-emerald-800'
                              : v.verificationStatus === 'rejected'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {v.verificationStatus}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        Owner: {v.ownerName} ({v.ownerEmail}) • {v.category} • {v.capacityTonnes}T
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => verifyVehicle(v._id, 'verified')}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1"
                    >
                      <ShieldCheck className="w-4 h-4" /> Approve Vehicle
                    </button>
                    <button
                      onClick={() => verifyVehicle(v._id, 'rejected')}
                      className="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-extrabold inline-flex items-center gap-1"
                    >
                      <XCircle className="w-4 h-4" /> Reject
                    </button>
                  </div>
                </div>

                {/* Submitted Documents */}
                <div className="pt-3 border-t border-slate-100">
                  <p className="text-xs font-bold uppercase text-slate-500 mb-2">
                    Submitted Private Compliance Documents ({v.documents?.length || 0})
                  </p>
                  {v.documents?.length === 0 ? (
                    <p className="text-xs text-slate-400">No documents uploaded yet.</p>
                  ) : (
                    <div className="grid sm:grid-cols-2 gap-3">
                      {v.documents.map((d) => (
                        <div key={d._id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-skybrand shrink-0" />
                            <div>
                              <p className="font-bold text-navy uppercase">{d.docType}</p>
                              <p className="text-slate-500 truncate max-w-[180px]">{d.originalName}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold uppercase text-[10px] px-2 py-0.5 rounded bg-white border">
                              {d.verificationStatus}
                            </span>
                            {d.verificationStatus !== 'verified' && (
                              <button
                                onClick={() => verifyDoc(d._id, 'verified')}
                                className="p-1 rounded bg-emerald-600 text-white"
                                title="Approve Document"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
