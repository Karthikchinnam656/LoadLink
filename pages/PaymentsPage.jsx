import React, { useEffect, useState } from 'react';
import { CheckCircle2, CreditCard, Receipt, ShieldCheck } from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function PaymentsPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [gatewayMode, setGatewayMode] = useState('demo_gateway');
  const [pendingOrder, setPendingOrder] = useState(null);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const loadAll = async () => {
    const [bRes, pRes] = await Promise.all([api.get('/bookings'), api.get('/payments')]);
    setBookings(bRes.data.bookings || []);
    setPayments(pRes.data.payments || []);
    setGatewayMode(pRes.data.gatewayMode || 'demo_gateway');
  };

  useEffect(() => {
    loadAll();
  }, []);

  const initiatePayment = async (bookingId, paymentType) => {
    setError('');
    setMsg('');
    try {
      const { data } = await api.post('/payments/create-order', { bookingId, paymentType });
      setPendingOrder(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not initiate payment.');
    }
  };

  const confirmDemoPayment = async () => {
    if (!pendingOrder) return;
    setError('');
    try {
      const { data } = await api.post('/payments/confirm', {
        bookingId: pendingOrder.bookingId,
        paymentType: pendingOrder.paymentType,
        amount: pendingOrder.amount,
        orderId: pendingOrder.orderId,
        mode: pendingOrder.mode,
      });
      setMsg(`Payment confirmed! Receipt ${data.payment.receiptNumber} generated.`);
      setPendingOrder(null);
      loadAll();
    } catch (err) {
      setError(err.response?.data?.error || 'Payment confirmation failed.');
    }
  };

  const payableBookings = bookings.filter(
    (b) => b.balanceDue > 0 && !['rejected', 'cancelled'].includes(b.status)
  );

  return (
    <div className="bg-logistics-soft min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase text-cargo">Secure Freight Payments</span>
            <h1 className="text-3xl font-black text-navy">Payments &amp; Booking Receipts</h1>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-navy inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-skybrand" />
            Gateway: {gatewayMode === 'razorpay_test' ? 'Razorpay Test Mode' : 'Demo Payment Gateway'}
          </span>
        </div>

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

        {/* Confirmation Modal for Gateway Step */}
        {pendingOrder && (
          <div className="bg-navy text-white rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-cargo" /> Confirm Freight Payment
              </h2>
              <span className="text-xs bg-white/15 px-3 py-1 rounded-full font-bold">
                Order: {pendingOrder.orderId}
              </span>
            </div>
            <p className="text-sm text-skybrand-soft">
              {pendingOrder.notice || 'Complete checkout confirmation to record payment receipt.'}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-2xl font-black">
                Amount: ₹{Number(pendingOrder.amount).toLocaleString('en-IN')} ({pendingOrder.paymentType})
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setPendingOrder(null)}
                  className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDemoPayment}
                  className="px-5 py-2.5 rounded-xl bg-cargo hover:bg-cargo-dark text-white text-xs font-extrabold"
                >
                  Confirm &amp; Pay Now
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Shopkeeper Due Bookings */}
        {user?.role === 'shopkeeper' && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-lg font-black text-navy">Pending Freight Balances</h2>
            {payableBookings.length === 0 ? (
              <p className="text-sm text-slate-500">All your active bookings are paid up to date.</p>
            ) : (
              <div className="space-y-3">
                {payableBookings.map((b) => (
                  <div key={b._id} className="p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-black text-navy">
                        {b.pickupLocation} → {b.deliveryDestination}
                      </p>
                      <p className="text-xs text-slate-500">
                        Total: ₹{b.agreedPrice.toLocaleString('en-IN')} • Paid: ₹{b.paidAmount.toLocaleString('en-IN')} •
                        Balance Due: <strong className="text-cargo">₹{b.balanceDue.toLocaleString('en-IN')}</strong>
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {b.paidAmount === 0 && (
                        <button
                          onClick={() => initiatePayment(b._id, 'advance')}
                          className="px-4 py-2 rounded-xl bg-skybrand text-white text-xs font-extrabold"
                        >
                          Pay 30% Advance (₹{b.advanceAmount.toLocaleString('en-IN')})
                        </button>
                      )}
                      <button
                        onClick={() => initiatePayment(b._id, 'remaining')}
                        className="px-4 py-2 rounded-xl bg-cargo text-white text-xs font-extrabold"
                      >
                        Pay Full Balance (₹{b.balanceDue.toLocaleString('en-IN')})
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Transaction History */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <h2 className="text-lg font-black text-navy mb-4 flex items-center gap-2">
            <Receipt className="w-5 h-5 text-skybrand" /> Transaction History &amp; Receipts
          </h2>
          {payments.length === 0 ? (
            <p className="text-sm text-slate-500">No transactions recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 text-xs uppercase">
                    <th className="py-3 pr-4">Receipt #</th>
                    <th className="py-3 pr-4">Route</th>
                    <th className="py-3 pr-4">Type</th>
                    <th className="py-3 pr-4">Amount</th>
                    <th className="py-3 pr-4">Provider</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {payments.map((p) => (
                    <tr key={p._id}>
                      <td className="py-3 pr-4 font-bold text-navy">{p.receiptNumber}</td>
                      <td className="py-3 pr-4 text-slate-700">{p.route}</td>
                      <td className="py-3 pr-4 capitalize">{p.paymentType}</td>
                      <td className="py-3 pr-4 font-black text-navy">₹{Number(p.amount).toLocaleString('en-IN')}</td>
                      <td className="py-3 pr-4 text-xs text-slate-500">{p.provider}</td>
                      <td className="py-3">
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold uppercase">
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
