import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ShieldCheck, QrCode, Timer, Banknote, ArrowRight, CalendarClock, CheckCircle2 } from 'lucide-react';
import { CartItem } from '../types';
import { Notification, OrderHistory, View } from '../App';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
// QR image served from public folder — no import needed

interface PaymentViewProps {
  onConfirm: (method: 'upi' | 'counter') => void;
  onBack: () => void;
  total: number;
  items: CartItem[];
  preOrderTime: string;
  notifications: Notification[];
  unreadCount: number;
  orderHistory: OrderHistory[];
  onMarkAllRead: () => void;
  onNavigate: (v: View) => void;
}

export default function PaymentView({ onConfirm, onBack, total, items, preOrderTime, notifications, unreadCount, orderHistory, onMarkAllRead, onNavigate }: PaymentViewProps) {
  const [selectedMethod, setSelectedMethod] = useState<'upi' | 'counter'>('upi');
  const [timer, setTimer] = useState(5 * 60); // 5 min

  // Countdown for UPI
  useEffect(() => {
    if (selectedMethod !== 'upi') return;
    if (timer <= 0) return;
    const t = setInterval(() => setTimer(s => s - 1), 1000);
    return () => clearInterval(t);
  }, [selectedMethod, timer]);

  useEffect(() => {
    if (selectedMethod === 'upi') setTimer(5 * 60);
  }, [selectedMethod]);

  const mins = Math.floor(timer / 60).toString().padStart(2, '0');
  const secs = (timer % 60).toString().padStart(2, '0');
  const subtotal = items.reduce((a, i) => a + i.price * i.quantity, 0);

  return (
    <div className="min-h-screen bg-surface">
      <NavBar onNavigate={onNavigate} notifications={notifications} unreadCount={unreadCount} orderHistory={orderHistory} onMarkAllRead={onMarkAllRead} activeLabel="payment" />

      <main className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-outline hover:text-primary mb-8 transition-all group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold text-sm uppercase tracking-widest">Back to Cart</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* ── Payment Methods ── */}
          <div className="lg:col-span-8 space-y-5">
            <div className="bg-white rounded-[2rem] p-8 border border-outline-variant/20 shadow-ambient">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                <div>
                  <h1 className="text-2xl font-bold text-on-surface">Secure Checkout</h1>
                  <p className="text-sm font-medium text-on-surface-variant mt-1">Select your payment method</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full border border-green-100">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-black uppercase tracking-widest">Secure</span>
                </div>
              </div>

              {/* Payment method selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {/* Option 1: UPI */}
                <button
                  onClick={() => setSelectedMethod('upi')}
                  className={`relative p-5 rounded-2xl border-2 text-left transition-all ${
                    selectedMethod === 'upi'
                      ? 'border-primary bg-primary/5 shadow-md'
                      : 'border-outline-variant/30 hover:border-primary/50'
                  }`}
                >
                  {selectedMethod === 'upi' && (
                    <CheckCircle2 className="absolute top-3 right-3 w-5 h-5 text-primary" />
                  )}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${selectedMethod === 'upi' ? 'bg-primary text-white' : 'bg-surface-container-low text-outline'}`}>
                    <QrCode className="w-6 h-6" />
                  </div>
                  <p className={`font-bold text-sm ${selectedMethod === 'upi' ? 'text-primary' : 'text-on-surface'}`}>Online Payment</p>
                  <p className="text-xs text-on-surface-variant mt-1">Scan QR · GPay · PhonePe · Paytm</p>
                  <span className="mt-2 inline-block text-[10px] font-black bg-primary text-white px-2 py-0.5 rounded-full uppercase">Recommended</span>
                </button>

                {/* Option 2: Cash at Counter */}
                <button
                  onClick={() => setSelectedMethod('counter')}
                  className={`relative p-5 rounded-2xl border-2 text-left transition-all ${
                    selectedMethod === 'counter'
                      ? 'border-primary bg-primary/5 shadow-md'
                      : 'border-outline-variant/30 hover:border-primary/50'
                  }`}
                >
                  {selectedMethod === 'counter' && (
                    <CheckCircle2 className="absolute top-3 right-3 w-5 h-5 text-primary" />
                  )}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${selectedMethod === 'counter' ? 'bg-primary text-white' : 'bg-surface-container-low text-outline'}`}>
                    <Banknote className="w-6 h-6" />
                  </div>
                  <p className={`font-bold text-sm ${selectedMethod === 'counter' ? 'text-primary' : 'text-on-surface'}`}>Cash at Counter</p>
                  <p className="text-xs text-on-surface-variant mt-1">Pay cash when you collect your order</p>
                  <span className="mt-2 inline-block text-[10px] font-black bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full uppercase">Pay later</span>
                </button>
              </div>

              {/* UPI QR Panel */}
              <AnimatePresence mode="wait">
                {selectedMethod === 'upi' && (
                  <motion.div key="upi" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}
                    className="border border-outline-variant/20 rounded-2xl p-6 bg-surface-container-lowest">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                      {/* QR Code */}
                      <div className="shrink-0">
                        <div className="w-56 h-56 rounded-2xl shadow-lg border-2 border-primary/20 overflow-hidden">
                          <img
                            src="/QR.jpeg"
                            alt="PhonePe UPI QR Code"
                            width={224}
                            height={224}
                            style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>
                        {/* Timer below QR — not overlapping */}
                        <div className="mt-3 flex justify-center">
                          <div className="bg-white border border-outline-variant/30 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-sm">
                            <Timer className={`w-3.5 h-3.5 ${timer < 60 ? 'text-red-500' : 'text-primary'}`} />
                            <span className={`text-xs font-black ${timer < 60 ? 'text-red-500' : 'text-primary'}`}>{mins}:{secs}</span>
                          </div>
                        </div>
                      </div>

                      {/* Instructions */}
                      <div className="flex-1 space-y-4 text-center md:text-left">
                        <h3 className="text-lg font-bold text-on-surface">Scan & Pay ₹{total.toFixed(2)}</h3>
                        <div className="space-y-2">
                          {[
                            'Open any UPI app (GPay, PhonePe, Paytm)',
                            'Scan the QR code on the left',
                            'Confirm payment of ₹' + total.toFixed(2),
                            'Click "Confirm Payment" below',
                          ].map((step, i) => (
                            <div key={i} className="flex items-start gap-2.5">
                              <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">{i+1}</span>
                              <p className="text-sm text-on-surface-variant font-medium">{step}</p>
                            </div>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                          {['Google Pay', 'PhonePe', 'Paytm', 'BHIM'].map(app => (
                            <span key={app} className="text-xs font-bold bg-surface-container-low px-3 py-1 rounded-full border border-outline-variant/20">{app}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {selectedMethod === 'counter' && (
                  <motion.div key="counter" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}
                    className="border border-outline-variant/20 rounded-2xl p-6 bg-surface-container-lowest">
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                      <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                        <Banknote className="w-10 h-10 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-on-surface mb-2">Pay at Counter</h3>
                        <p className="text-sm text-on-surface-variant leading-relaxed">
                          Your order will be placed immediately. Collect your token number and pay <span className="font-bold text-on-surface">₹{total.toFixed(2)}</span> in cash when you pick up your order at <span className="font-bold text-primary">Counter 2</span>.
                        </p>
                        <div className="mt-3 flex items-center gap-2 text-xs font-bold text-orange-600 bg-orange-50 border border-orange-100 px-3 py-2 rounded-lg w-fit">
                          ⚠️ Please carry exact change if possible
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ── Order Summary ── */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl border border-outline-variant/20 shadow-ambient sticky top-24 overflow-hidden">
              <div className="p-6 border-b border-outline-variant/10">
                <h2 className="text-xl font-bold text-on-surface">Order Summary</h2>
              </div>
              <div className="p-6 space-y-5">
                {preOrderTime && (
                  <div className="flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-xl px-4 py-3">
                    <CalendarClock className="w-4 h-4 text-primary shrink-0" />
                    <p className="text-xs font-bold text-primary">Pre-Order for <span className="underline">{preOrderTime}</span></p>
                  </div>
                )}

                <div className="space-y-2 pb-4 border-b border-dashed border-outline-variant/30 max-h-48 overflow-y-auto">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-8 h-8 rounded-lg object-cover shrink-0" />
                      <span className="text-sm text-on-surface truncate flex-1">{item.name} × {item.quantity}</span>
                      <span className="text-sm font-bold shrink-0">₹{(item.price * item.quantity).toFixed(0)}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 text-sm font-semibold">
                  <div className="flex justify-between text-on-surface-variant"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between text-on-surface-variant"><span>Platform Fee</span><span>₹20.00</span></div>
                  <div className="flex justify-between text-on-surface-variant"><span>GST (5%)</span><span>₹{(subtotal * 0.05).toFixed(2)}</span></div>
                </div>

                <div className="pt-4 border-t border-outline-variant/20 flex justify-between items-center">
                  <p className="text-xs font-black uppercase tracking-widest text-outline">Total</p>
                  <p className="text-3xl font-black text-primary">₹{total.toFixed(2)}</p>
                </div>

                {/* Selected method badge */}
                <div className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold ${selectedMethod === 'upi' ? 'bg-primary/5 text-primary border border-primary/20' : 'bg-orange-50 text-orange-700 border border-orange-100'}`}>
                  {selectedMethod === 'upi' ? <><QrCode className="w-4 h-4" /> Paying via UPI / QR Scan</> : <><Banknote className="w-4 h-4" /> Paying Cash at Counter</>}
                </div>

                <button
                  onClick={() => onConfirm(selectedMethod)}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-base hover:shadow-float active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                >
                  {selectedMethod === 'upi' ? 'Confirm Payment' : 'Place Order'}
                  <ArrowRight className="w-5 h-5" />
                </button>
                <p className="text-center text-[10px] font-bold text-outline">
                  By confirming, you agree to our <a href="#" className="underline">Terms of Service</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer onNavigate={onNavigate} minimal />
    </div>
  );
}
