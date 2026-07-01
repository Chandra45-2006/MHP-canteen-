import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Trash2, Plus, Minus, ArrowRight, UserCheck, UtensilsCrossed, ShoppingBag, ChevronLeft, Ticket, Clock, Users, Zap, CalendarClock, MapPin } from 'lucide-react';
import { CartItem } from '../types';
import { Notification, OrderHistory, View } from '../App';
import { Table, queueApi, authStore } from '../api/client';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

interface CartViewProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
  onBack: () => void;
  onPreOrderTime: (time: string) => void;
  notifications: Notification[];
  unreadCount: number;
  orderHistory: OrderHistory[];
  onMarkAllRead: () => void;
  onNavigate: (v: View) => void;
  selectedTable: Table | null;
  onTableSelect: (table: Table | null) => void;
  onNavigateToTableSelection: () => void;
}

// Fallback static slots shown while API loads
const STATIC_SLOTS = [
  { time: '12:00 PM', queue: 38, wait: 18, level: 'high' },
  { time: '12:30 PM', queue: 22, wait: 10, level: 'medium' },
  { time: '01:00 PM', queue: 41, wait: 22, level: 'high' },
  { time: '01:30 PM', queue: 14, wait: 6,  level: 'low' },
  { time: '02:00 PM', queue: 8,  wait: 3,  level: 'low' },
  { time: '02:30 PM', queue: 19, wait: 8,  level: 'medium' },
];

export default function CartView({
  items, onUpdateQuantity, onRemove, onCheckout, onBack, onPreOrderTime,
  notifications, unreadCount, orderHistory, onMarkAllRead, onNavigate,
  selectedTable, onTableSelect, onNavigateToTableSelection
}: CartViewProps) {
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [orderMode, setOrderMode] = useState<'now' | 'preorder'>('now');
  const [diningMode, setDiningMode] = useState<'takeaway' | 'dinein'>('takeaway');
  const [queueData, setQueueData] = useState<{ queue: number; wait: number; level: string } | null>(null);
  const [timeSlots, setTimeSlots] = useState(STATIC_SLOTS);
  const currentUser = authStore.getUser();

  // Fetch live queue from API
  useEffect(() => {
    queueApi.getStatus().then(res => {
      setQueueData(res.current);
      if (res.slots && res.slots.length > 0) setTimeSlots(res.slots);
    }).catch(() => {
      // keep static fallback
    });
  }, []);

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const platformFee = items.length > 0 ? 20 : 0;
  const tax = subtotal * 0.05;
  const total = subtotal + platformFee + tax;

  const handleCheckout = () => {
    onPreOrderTime(orderMode === 'preorder' ? selectedSlot : '');
    onCheckout();
  };

  return (
    <div className="min-h-screen bg-surface">
      <NavBar
        onNavigate={onNavigate}
        notifications={notifications}
        unreadCount={unreadCount}
        orderHistory={orderHistory}
        onMarkAllRead={onMarkAllRead}
        activeLabel="cart"
      />

      <main className="pt-24 pb-12 px-6 max-w-7xl mx-auto min-h-screen">
        <div className="mb-10">
          <button onClick={onBack} className="flex items-center gap-2 text-outline hover:text-primary mb-4 transition-all group">
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold text-sm uppercase tracking-widest">Back to menu</span>
          </button>
          <h1 className="text-4xl font-bold font-display text-on-surface mb-2">Review Your Order</h1>
          <p className="font-medium text-on-surface-variant">You have {items.length} items in your cart from <span className="font-bold text-primary">Main Canteen</span></p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white border border-outline-variant/20 rounded-2xl p-5 flex gap-6 items-center shadow-ambient hover:shadow-md transition-shadow"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-surface-container-low border border-outline-variant/10">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold text-on-surface">{item.name}</h3>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-error hover:bg-error/10 p-2 rounded-full transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-sm font-medium text-on-surface-variant mb-4">{item.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-black text-primary">₹{item.price}</span>
                    <div className="flex items-center gap-4 bg-surface-container-low rounded-xl px-2 py-1 border border-outline-variant/30">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white text-primary transition-all active:scale-90"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-black text-on-surface w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white text-primary transition-all active:scale-90"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            <button 
              onClick={onBack}
              className="w-full py-5 border-2 border-dashed border-outline-variant/30 rounded-2xl text-on-surface-variant font-bold hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-3 group"
            >
              <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
              Add more items from the menu
            </button>

            {/* ── AI Queue Prediction + Pre-Order ── */}
            <div className="bg-white border border-outline-variant/20 rounded-3xl p-8 shadow-ambient space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-on-surface">AI Queue Prediction</h3>
                  <p className="text-xs text-on-surface-variant">Smart wait-time estimates based on current canteen load</p>
                </div>
              </div>

              {/* Order Mode Toggle */}
              <div className="flex gap-3">
                <button
                  onClick={() => setOrderMode('now')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm border-2 transition-all ${orderMode === 'now' ? 'border-primary bg-primary text-white' : 'border-outline-variant/30 text-on-surface-variant hover:border-primary/50'}`}
                >
                  <Zap className="w-4 h-4" /> Order Now
                </button>
                <button
                  onClick={() => setOrderMode('preorder')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm border-2 transition-all ${orderMode === 'preorder' ? 'border-primary bg-primary text-white' : 'border-outline-variant/30 text-on-surface-variant hover:border-primary/50'}`}
                >
                  <CalendarClock className="w-4 h-4" /> Pre-Order
                </button>
              </div>

              {/* Current queue status */}
              {orderMode === 'now' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className={`border rounded-2xl p-4 text-center ${
                      (queueData?.level || 'medium') === 'high' ? 'bg-red-50 border-red-100' :
                      (queueData?.level || 'medium') === 'medium' ? 'bg-orange-50 border-orange-100' :
                      'bg-green-50 border-green-100'
                    }`}>
                      <Users className={`w-5 h-5 mx-auto mb-1 ${
                        (queueData?.level || 'medium') === 'high' ? 'text-red-500' :
                        (queueData?.level || 'medium') === 'medium' ? 'text-orange-500' : 'text-green-500'
                      }`} />
                      <p className={`text-2xl font-black ${
                        (queueData?.level || 'medium') === 'high' ? 'text-red-600' :
                        (queueData?.level || 'medium') === 'medium' ? 'text-orange-600' : 'text-green-600'
                      }`}>{queueData?.queue ?? '—'}</p>
                      <p className="text-xs font-semibold text-gray-500">People in queue</p>
                    </div>
                    <div className={`border rounded-2xl p-4 text-center ${
                      (queueData?.level || 'medium') === 'high' ? 'bg-red-50 border-red-100' :
                      (queueData?.level || 'medium') === 'medium' ? 'bg-orange-50 border-orange-100' :
                      'bg-green-50 border-green-100'
                    }`}>
                      <Clock className={`w-5 h-5 mx-auto mb-1 ${
                        (queueData?.level || 'medium') === 'high' ? 'text-red-500' :
                        (queueData?.level || 'medium') === 'medium' ? 'text-orange-500' : 'text-green-500'
                      }`} />
                      <p className={`text-2xl font-black ${
                        (queueData?.level || 'medium') === 'high' ? 'text-red-600' :
                        (queueData?.level || 'medium') === 'medium' ? 'text-orange-600' : 'text-green-600'
                      }`}>~{queueData?.wait ?? '—'} min</p>
                      <p className="text-xs font-semibold text-gray-500">Estimated wait</p>
                    </div>
                  </div>
                  <div className={`flex items-center gap-2 border rounded-xl px-4 py-3 ${
                    (queueData?.level || 'medium') === 'high' ? 'bg-red-50 border-red-100' :
                    (queueData?.level || 'medium') === 'medium' ? 'bg-orange-50 border-orange-100' :
                    'bg-green-50 border-green-100'
                  }`}>
                    <span className={`w-2 h-2 rounded-full animate-pulse ${
                      (queueData?.level || 'medium') === 'high' ? 'bg-red-500' :
                      (queueData?.level || 'medium') === 'medium' ? 'bg-orange-500' : 'bg-green-500'
                    }`} />
                    <p className={`text-xs font-bold ${
                      (queueData?.level || 'medium') === 'high' ? 'text-red-700' :
                      (queueData?.level || 'medium') === 'medium' ? 'text-orange-700' : 'text-green-700'
                    }`}>
                      {(queueData?.level || 'medium') === 'high' ? 'Peak hours — consider pre-ordering to skip the queue!' :
                       (queueData?.level || 'medium') === 'medium' ? 'Moderate queue — order now or pre-order a slot.' :
                       'Low queue — great time to order!'}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Pre-order slot picker */}
              {orderMode === 'preorder' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                  <p className="text-sm font-semibold text-on-surface-variant">Select your pickup time slot:</p>
                  <div className="grid grid-cols-2 gap-3">
                    {timeSlots.map(slot => (
                      <button
                        key={slot.time}
                        onClick={() => setSelectedSlot(slot.time)}
                        className={`relative p-3 rounded-2xl border-2 text-left transition-all ${
                          selectedSlot === slot.time ? 'border-primary bg-primary/5' : 'border-outline-variant/30 hover:border-primary/40'
                        }`}
                      >
                        <p className="font-black text-on-surface text-sm">{slot.time}</p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <Users className="w-3 h-3 text-outline" />
                          <span className="text-xs text-on-surface-variant">{slot.queue} in queue</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-outline" />
                          <span className="text-xs text-on-surface-variant">~{slot.wait} min wait</span>
                        </div>
                        <span className={`absolute top-2 right-2 text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                          slot.level === 'low' ? 'bg-green-100 text-green-700' :
                          slot.level === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>{slot.level}</span>
                      </button>
                    ))}
                  </div>
                  {selectedSlot && (
                    <div className="flex items-center gap-2 bg-green-50 border border-green-100 rounded-xl px-4 py-3">
                      <span className="w-2 h-2 bg-green-500 rounded-full" />
                      <p className="text-xs font-bold text-green-700">Pre-order set for <span className="underline">{selectedSlot}</span> — food ready on arrival!</p>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="bg-white border border-outline-variant/20 rounded-3xl p-8 shadow-ambient space-y-8">
              <h2 className="text-2xl font-bold text-on-surface leading-tight">Payment Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between font-semibold text-on-surface-variant">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-on-surface-variant">
                  <span>Platform Fee</span>
                  <span>₹{platformFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-on-surface-variant">
                  <span>Taxes (GST 5%)</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
                <div className="pt-6 border-t border-outline-variant/20 flex justify-between items-center">
                  <span className="text-lg font-bold text-on-surface">Total Amount</span>
                  <span className="text-3xl font-black text-primary">₹{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Coupon */}
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Enter coupon code"
                  className="w-full pl-10 pr-24 py-4 bg-surface-container-low border border-outline-variant/30 rounded-2xl focus:ring-primary focus:border-primary outline-none transition-all font-semibold"
                />
                <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-outline" />
                <button className="absolute right-2 top-2 bottom-2 px-6 bg-white text-primary border border-primary/20 rounded-xl font-bold text-sm hover:bg-primary hover:text-white transition-all">
                  Apply
                </button>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={handleCheckout}
                  disabled={orderMode === 'preorder' && !selectedSlot}
                  className="w-full py-5 bg-primary text-white rounded-2xl font-bold text-lg shadow-float hover:bg-primary/90 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {orderMode === 'preorder' ? (selectedSlot ? `Pre-Order for ${selectedSlot}` : 'Select a Time Slot') : 'Proceed to Payment'}
                  <ArrowRight className="w-5 h-5" />
                </button>
                <p className="text-center text-xs font-semibold text-outline">
                  By proceeding, you agree to our <a href="#" className="underline">Terms of Service</a>
                </p>
              </div>

              {/* Status */}
              <div className="p-4 bg-primary-fixed/20 rounded-2xl border border-primary/10 flex items-start gap-4">
                <UserCheck className="w-6 h-6 text-primary flex-shrink-0" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-on-surface">
                    {currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Guest User'}
                  </p>
                  <p className="text-xs font-medium text-on-surface-variant">
                    {currentUser?.email || 'Not logged in'}
                  </p>
                </div>
              </div>
            </div>

            {/* Delivery Options */}
            <div className="mt-6">
              <p className="text-sm font-bold text-on-surface mb-3">Select Dining Option:</p>
              <div className="flex gap-4">
                <button 
                  onClick={() => {
                    setDiningMode('takeaway');
                    onTableSelect(null);
                  }}
                  className={`flex-1 p-4 border-2 rounded-2xl text-center transition-all group ${
                    diningMode === 'takeaway' 
                      ? 'border-primary bg-primary-fixed/20' 
                      : 'border-outline-variant/30 hover:border-primary/50 text-on-surface-variant'
                  }`}
                >
                  <ShoppingBag className={`w-6 h-6 mx-auto mb-2 ${diningMode === 'takeaway' ? 'text-primary' : 'group-hover:text-primary transition-colors'}`} />
                  <span className={`text-xs font-black uppercase tracking-widest ${diningMode === 'takeaway' ? 'text-primary' : 'group-hover:text-primary transition-colors'}`}>Takeaway</span>
                </button>
                <button 
                  onClick={() => setDiningMode('dinein')}
                  className={`flex-1 p-4 border-2 rounded-2xl text-center transition-all group ${
                    diningMode === 'dinein' 
                      ? 'border-primary bg-primary-fixed/20' 
                      : 'border-outline-variant/30 hover:border-primary/50 text-on-surface-variant'
                  }`}
                >
                  <UtensilsCrossed className={`w-6 h-6 mx-auto mb-2 ${diningMode === 'dinein' ? 'text-primary' : 'group-hover:text-primary transition-colors'}`} />
                  <span className={`text-xs font-bold uppercase tracking-widest ${diningMode === 'dinein' ? 'text-primary' : 'group-hover:text-primary transition-colors'}`}>Dine-in</span>
                </button>
              </div>

              {/* Table Selection for Dine-in */}
              {diningMode === 'dinein' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4"
                >
                  {selectedTable ? (
                    <div className="bg-primary-fixed/10 border border-primary/20 rounded-2xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm font-bold text-on-surface">Table {selectedTable.number}</p>
                          <p className="text-xs text-on-surface-variant">{selectedTable.zone} • Capacity: {selectedTable.capacity}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => onTableSelect(null)}
                        className="text-error hover:bg-error/10 p-2 rounded-full transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={onNavigateToTableSelection}
                      className="w-full py-4 bg-white border-2 border-dashed border-primary/30 rounded-2xl text-primary font-bold hover:bg-primary-fixed/5 transition-all flex items-center justify-center gap-2"
                    >
                      <MapPin className="w-5 h-5" />
                      Select a Table
                    </button>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer onNavigate={onNavigate} minimal />
    </div>
  );
}
