import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, MessageSquare, Mail, Download, History, Plus } from 'lucide-react';
import { CartItem } from '../types';
import { Notification, OrderHistory, View } from '../App';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import { generateInvoicePDF } from '../utils/invoiceGenerator';

interface ConfirmationViewProps {
  onTrackOrder: () => void;
  onContinueShopping: () => void;
  orderedItems: CartItem[];
  orderId?: string;
  paymentMethod?: string;
  tableNumber?: string;
  notifications: Notification[];
  unreadCount: number;
  orderHistory: OrderHistory[];
  onMarkAllRead: () => void;
  onNavigate: (v: View) => void;
}

export default function ConfirmationView({ onTrackOrder, onContinueShopping, orderedItems, orderId, paymentMethod, tableNumber, notifications, unreadCount, orderHistory, onMarkAllRead, onNavigate }: ConfirmationViewProps) {
  const subtotal = orderedItems.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const total = subtotal + (orderedItems.length > 0 ? 20 : 0) + subtotal * 0.05;
  const displayOrderId = orderId || `MHP-${Math.floor(Math.random() * 90000) + 10000}`;
  const suggestedItems = orderedItems.slice(0, 3);

  const handleDownloadInvoice = () => {
    generateInvoicePDF({
      orderId: displayOrderId,
      items: orderedItems,
      paymentMethod: paymentMethod || 'online',
      tableNumber,
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div className="min-h-screen bg-surface">
      <NavBar
        onNavigate={onNavigate}
        notifications={notifications}
        unreadCount={unreadCount}
        orderHistory={orderHistory}
        onMarkAllRead={onMarkAllRead}
        onViewOrders={onTrackOrder}
        activeLabel="orders"
      />

      <main className="pt-24 pb-24 px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.section 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white border border-outline-variant/30 p-10 md:p-14 rounded-3xl shadow-ambient text-center lg:text-left"
            >
              <div className="flex flex-col lg:flex-row items-center gap-6 mb-10">
                <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center shadow-inner">
                  <CheckCircle2 className="w-10 h-10 fill-green-600/10" />
                </div>
                <div className="space-y-1">
                  <h1 className="text-4xl font-bold text-on-surface">Payment Successful!</h1>
                  <p className="text-lg font-medium text-on-surface-variant">Your order has been placed and is being prepared.</p>
                </div>
              </div>

              {/* Logistics Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-primary-container/10 border border-primary-container/20 p-6 rounded-2xl text-center shadow-sm">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-2">Table Number</p>
                  <p className="text-5xl font-black text-primary-container">12</p>
                </div>
                <div className="bg-primary-container/10 border border-primary-container/20 p-6 rounded-2xl text-center shadow-sm">
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-2">Pickup Counter</p>
                  <p className="text-5xl font-black text-primary-container">2</p>
                </div>
              </div>

              {/* Notification Status */}
              <div className="mt-10 space-y-3">
                <div className="flex items-center gap-3 text-on-surface-variant font-semibold bg-surface-container-low p-4 rounded-xl border border-outline-variant/10">
                  <MessageSquare className="w-5 h-5 text-green-600" />
                  <span className="text-sm">SMS sent to <span className="font-black text-on-surface">+91 98XXX...</span></span>
                </div>
                <div className="flex items-center gap-3 text-on-surface-variant font-semibold bg-surface-container-low p-4 rounded-xl border border-outline-variant/10">
                  <Mail className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Receipt sent to your email</span>
                </div>
              </div>
            </motion.section>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onTrackOrder}
                className="flex-1 bg-primary text-white font-bold py-5 px-8 rounded-full shadow-float hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 text-lg"
              >
                <History className="w-6 h-6" />
                Track Order
              </button>
              <button onClick={handleDownloadInvoice} className="flex-1 bg-white border-2 border-outline-variant/30 text-on-surface font-bold py-5 px-8 rounded-full hover:bg-surface-container-low transition-all active:scale-95 flex items-center justify-center gap-3 text-lg">
                <Download className="w-6 h-6" />
                Download Invoice
              </button>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="lg:col-span-5">
            <div className="bg-white border border-outline-variant/20 rounded-3xl overflow-hidden shadow-ambient sticky top-24">
              <div className="p-6 bg-surface-container-high border-b border-outline-variant/20">
                <h2 className="text-lg font-bold text-on-surface">Order Summary</h2>
                <p className="text-xs font-bold text-outline uppercase tracking-widest mt-1">Order #{displayOrderId}</p>
              </div>
              
              <div className="p-6 space-y-6">
                {orderedItems.slice(0, 3).map((item, idx) => (
                  <div key={item.id} className={`flex gap-4 items-center ${idx !== Math.min(orderedItems.length, 3) - 1 ? 'pb-6 border-b border-outline-variant/10' : ''}`}>
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container-low flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h3 className="text-sm font-bold text-on-surface truncate pr-2">{item.name}</h3>
                        <p className="text-sm font-black text-on-surface">₹{item.price}</p>
                      </div>
                      <p className="text-xs font-semibold text-on-surface-variant">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-surface-container-low space-y-2 border-t border-outline-variant/10">
                <div className="flex justify-between text-sm font-semibold text-on-surface-variant">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-on-surface-variant">
                  <span>Taxes & Fees</span>
                  <span>₹{(total - subtotal).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-black text-primary pt-3 border-t border-outline-variant/30 mt-3">
                  <span>Total Paid</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Suggested Items */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold mb-10 text-on-surface">Complete your meal?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {suggestedItems.map(item => (
              <motion.div 
                key={item.id}
                whileHover={{ y: -8 }}
                className="group bg-white border border-outline-variant/20 p-5 rounded-3xl shadow-ambient cursor-pointer"
              >
                <div className="aspect-video rounded-2xl bg-surface-container-low mb-5 overflow-hidden border border-outline-variant/10">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <h3 className="text-lg font-bold text-on-surface leading-tight">{item.name}</h3>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xl font-black text-primary">₹{item.price}</span>
                  <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-float active:scale-90 transition-all">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer onNavigate={onNavigate} minimal />
    </div>
  );
}
