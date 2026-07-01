import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ShoppingBag, Utensils, Receipt, ArrowRight, MessageSquare, CheckSquare } from 'lucide-react';
import { CartItem } from '../types';
import { Notification, OrderHistory, View } from '../App';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import { generateInvoicePDF } from '../utils/invoiceGenerator';

interface StatusViewProps {
  onBack: () => void;
  orderedItems: CartItem[];
  orderId?: string;
  paymentMethod?: string;
  notifications: Notification[];
  unreadCount: number;
  orderHistory: OrderHistory[];
  onMarkAllRead: () => void;
  onNavigate: (v: View) => void;
}

export default function StatusView({ onBack, orderedItems, orderId, paymentMethod, notifications, unreadCount, orderHistory, onMarkAllRead, onNavigate }: StatusViewProps) {
  const [secondsLeft, setSecondsLeft] = useState(12 * 60);
  const displayOrderId = orderId || `MHP-${Math.floor(Math.random() * 90000) + 10000}`;

  const handleDownloadInvoice = () => {
    generateInvoicePDF({
      orderId: displayOrderId,
      items: orderedItems,
      paymentMethod: paymentMethod || 'online',
      createdAt: new Date().toISOString(),
    });
  };

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setInterval(() => setSecondsLeft(s => s - 1), 1000);
    return () => clearInterval(t);
  }, [secondsLeft]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const isReady = secondsLeft <= 0;

  const subtotal = orderedItems.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const total = subtotal + (orderedItems.length > 0 ? 20 : 0) + subtotal * 0.05;

  return (
    <div className="min-h-screen bg-surface">
      <NavBar
        onNavigate={onNavigate}
        notifications={notifications}
        unreadCount={unreadCount}
        orderHistory={orderHistory}
        onMarkAllRead={onMarkAllRead}
        onViewOrders={onBack}
        activeLabel="orders"
      />

      <main className="pt-24 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
        {/* Status Hero */}
        <div className="mb-12 text-center flex flex-col items-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={`inline-flex items-center justify-center p-5 rounded-full mb-6 border-4 border-white shadow-ambient ${isReady ? 'bg-green-100' : 'bg-primary/10'}`}
          >
            {isReady
              ? <CheckCircle2 className="text-green-600 w-14 h-14" />
              : <Utensils className="text-primary w-14 h-14" />
            }
          </motion.div>

          <h1 className="text-4xl font-bold text-on-surface mb-2 tracking-tight">
            {isReady ? 'Your Order is Ready!' : 'Preparing Your Order...'}
          </h1>
          <p className="text-xl font-medium text-on-surface-variant mb-4">
            {isReady
              ? <>Please collect at <span className="text-primary font-black">Counter 2</span></>
              : <>Estimated ready in <span className="text-primary font-black">{mins}:{secs.toString().padStart(2, '0')} min</span></>
            }
          </p>

          {/* Live countdown bar */}
          {!isReady && (
            <div className="w-full max-w-md bg-surface-container-low rounded-full h-3 overflow-hidden border border-outline-variant/20">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${100 - (secondsLeft / (12 * 60)) * 100}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 bg-surface-container-low border border-outline-variant/30 py-4 px-8 rounded-2xl flex items-center gap-4 shadow-sm"
          >
            <MessageSquare className="text-primary w-5 h-5" />
            <span className="text-sm font-bold text-on-surface/80">
              {isReady ? 'Order ready notification sent to your phone and email' : 'You will be notified when your order is ready'}
            </span>
          </motion.div>
        </div>

        {/* Progress Tracker */}
        <section className="bg-white rounded-[2.5rem] p-10 md:p-16 mb-10 border border-outline-variant/20 shadow-ambient relative overflow-hidden">
          <div className="absolute top-12 right-12 z-10">
            <div className="bg-surface-container-high rounded-2xl px-6 py-3 border border-outline-variant/20 shadow-sm">
              <p className="text-[10px] font-black uppercase text-outline tracking-widest mb-1">Reference</p>
              <p className="text-2xl font-black text-on-surface">Counter 2</p>
            </div>
          </div>

          <div className="flex items-center justify-between max-w-4xl mx-auto relative mt-8">
            {/* Step 1 */}
            <div className="flex flex-col items-center gap-4 z-10">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white shadow-lg">
                <CheckSquare className="w-8 h-8" />
              </div>
              <span className="text-sm font-black text-on-surface">Order Placed</span>
            </div>
            <div className="flex-grow h-1.5 bg-primary rounded-full mx-[-1rem]"></div>

            {/* Step 2 */}
            <div className="flex flex-col items-center gap-4 z-10">
              <motion.div
                animate={!isReady ? { scale: [1, 1.08, 1] } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
                className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg ${!isReady ? 'bg-primary ring-8 ring-primary/10' : 'bg-primary'}`}
              >
                <Utensils className="w-8 h-8" />
              </motion.div>
              <span className={`text-sm font-black ${!isReady ? 'text-primary' : 'text-on-surface'}`}>
                {!isReady ? `Preparing (${mins}:${secs.toString().padStart(2, '0')})` : 'Prepared'}
              </span>
            </div>
            <div className={`flex-grow h-1.5 rounded-full mx-[-1rem] transition-all duration-1000 ${isReady ? 'bg-primary' : 'bg-outline-variant/30'}`}></div>

            {/* Step 3 */}
            <div className="flex flex-col items-center gap-4 z-10">
              <motion.div
                animate={isReady ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
                className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-xl ${isReady ? 'bg-primary ring-8 ring-primary/10' : 'bg-outline-variant/40'}`}
              >
                <ShoppingBag className="w-8 h-8" />
              </motion.div>
              <span className={`text-sm font-black ${isReady ? 'text-primary' : 'text-outline'}`}>Ready for Pickup</span>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Items Ordered — real cart data */}
          <div className="lg:col-span-2 bg-white rounded-[2rem] p-10 border border-outline-variant/20 shadow-ambient">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-on-surface">Items Ordered</h3>
              <span className="text-sm font-bold text-outline uppercase tracking-widest">Order #{displayOrderId}</span>
            </div>

            {orderedItems.length === 0 ? (
              <p className="text-on-surface-variant font-medium text-center py-10">No order data available.</p>
            ) : (
              <div className="space-y-6">
                {orderedItems.map((item, idx) => (
                  <div key={item.id} className={`flex items-center gap-6 ${idx !== orderedItems.length - 1 ? 'pb-6 border-b border-outline-variant/10' : ''}`}>
                    <img
                      className="w-20 h-20 rounded-2xl object-cover shadow-sm bg-surface-container-low flex-shrink-0"
                      src={item.image}
                      alt={item.name}
                    />
                    <div className="flex-grow">
                      <p className="text-lg font-bold text-on-surface">{item.name}</p>
                      <p className="text-sm font-medium text-on-surface-variant">{item.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-on-surface">Qty: {item.quantity}</p>
                      <p className="text-lg font-black text-primary">₹{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="space-y-8">
            <div className="bg-white rounded-[2rem] p-8 border border-outline-variant/20 shadow-ambient space-y-6">
              <h3 className="text-xl font-bold text-on-surface">Order Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between font-semibold text-on-surface-variant text-sm">
                  <span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-on-surface-variant text-sm">
                  <span>Platform Fee</span><span>₹20.00</span>
                </div>
                <div className="flex justify-between font-semibold text-on-surface-variant text-sm">
                  <span>GST (5%)</span><span>₹{(subtotal * 0.05).toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-outline-variant/20 flex justify-between items-end">
                  <span className="text-lg font-bold">Total Paid</span>
                  <span className="text-3xl font-black text-primary">₹{total.toFixed(2)}</span>
                </div>
              </div>
              <button onClick={handleDownloadInvoice} className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-float hover:bg-primary/90 active:scale-[0.98] transition-all flex items-center justify-center gap-3">
                <Receipt className="w-5 h-5" />
                Download Invoice
              </button>
            </div>

            <div className="bg-surface-container-low border-2 border-dashed border-outline-variant/30 rounded-[2rem] p-8 space-y-4">
              <h4 className="text-lg font-bold text-on-surface">Need help?</h4>
              <p className="text-sm font-medium text-on-surface-variant leading-relaxed">
                Our support team is available at the campus helpdesk for any assistance.
              </p>
              <button className="flex items-center gap-2 text-primary font-black uppercase text-xs tracking-widest hover:gap-3 transition-all">
                Contact Support <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer onNavigate={onNavigate} minimal />
    </div>
  );
}
