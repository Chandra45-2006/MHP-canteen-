import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bell, ShoppingCart, User, LogOut, Settings, ChevronDown,
  HelpCircle, Package, X, CheckCheck, Clock, Tag, Info
} from 'lucide-react';
import { Notification, OrderHistory, View } from '../App';

interface NavBarProps {
  onNavigate: (v: View) => void;
  notifications: Notification[];
  unreadCount: number;
  orderHistory: OrderHistory[];
  onMarkAllRead: () => void;
  cartCount?: number;
  onViewCart?: () => void;
  onViewOrders?: () => void;
  activeLabel?: string;
}

export default function NavBar({
  onNavigate, notifications, unreadCount, orderHistory,
  onMarkAllRead, cartCount = 0, onViewCart, onViewOrders, activeLabel
}: NavBarProps) {
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setShowProfile(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifications(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const notifIcon = (type: Notification['type']) => {
    if (type === 'order') return <Package className="w-4 h-4 text-primary" />;
    if (type === 'promo') return <Tag className="w-4 h-4 text-green-600" />;
    return <Info className="w-4 h-4 text-blue-500" />;
  };

  return (
    <header className="fixed top-0 w-full z-50 glass-effect border-b border-outline-variant/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => onNavigate('menu')}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <img
              src="/WhatsApp Image 2026-04-23 at 1.31.37 PM.jpeg"
              alt="MHP Canteen"
              className="w-9 h-9 object-contain rounded-lg"
            />
            <span className="text-xl font-black text-primary tracking-tight">MHP Smart Canteen</span>
          </button>

          {/* Nav links */}
          <nav className="hidden md:flex gap-6 font-semibold text-on-surface-variant">
            <button
              onClick={() => onNavigate('menu')}
              className={`hover:text-primary transition-all ${activeLabel === 'menu' ? 'text-primary border-b-2 border-primary pb-1' : ''}`}
            >
              Menu
            </button>
            {onViewOrders && (
              <button
                onClick={onViewOrders}
                className={`hover:text-primary transition-all ${activeLabel === 'orders' ? 'text-primary border-b-2 border-primary pb-1' : ''}`}
              >
                Orders
              </button>
            )}
          </nav>
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-2">
          {/* Cart */}
          {onViewCart && (
            <button
              onClick={onViewCart}
              className="relative p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-full transition-all"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => { setShowNotifications(p => !p); setShowProfile(false); }}
              className="relative p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-full transition-all"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full animate-pulse" />
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-12 w-80 bg-white border border-outline-variant/20 rounded-2xl shadow-lg overflow-hidden z-50"
                >
                  <div className="flex items-center justify-between px-5 py-4 border-b border-outline-variant/10 bg-surface-container-low">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-primary" />
                      <span className="font-bold text-on-surface text-sm">Notifications</span>
                      {unreadCount > 0 && (
                        <span className="bg-primary text-white text-[10px] font-black px-2 py-0.5 rounded-full">{unreadCount}</span>
                      )}
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={onMarkAllRead}
                        className="flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                      >
                        <CheckCheck className="w-3 h-3" /> Mark all read
                      </button>
                    )}
                  </div>

                  <div className="max-h-72 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="py-10 text-center">
                        <Bell className="w-8 h-8 text-outline mx-auto mb-2 opacity-40" />
                        <p className="text-sm font-semibold text-outline">No notifications yet</p>
                        <p className="text-xs text-outline/60 mt-1">Place an order to get started</p>
                      </div>
                    ) : (
                      notifications.map(n => (
                        <div
                          key={n.id}
                          className={`flex gap-3 px-5 py-4 border-b border-outline-variant/10 last:border-0 ${!n.read ? 'bg-primary/3' : ''}`}
                        >
                          <div className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center flex-shrink-0 mt-0.5">
                            {notifIcon(n.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-bold text-on-surface">{n.title}</p>
                              {!n.read && <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-1.5" />}
                            </div>
                            <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">{n.message}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <Clock className="w-3 h-3 text-outline" />
                              <span className="text-[10px] text-outline">{n.time}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => { setShowProfile(p => !p); setShowNotifications(false); }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-outline-variant/40 hover:border-primary/40 hover:bg-primary/5 transition-all"
            >
              <div className="w-7 h-7 rounded-full bg-surface-container-high border border-outline-variant/40 flex items-center justify-center">
                <User className="w-3.5 h-3.5 text-outline" />
              </div>
              <ChevronDown className={`w-3.5 h-3.5 text-outline transition-transform ${showProfile ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {showProfile && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-12 w-72 bg-white border border-outline-variant/20 rounded-2xl shadow-lg overflow-hidden z-50"
                >
                  {/* Header */}
                  <div className="px-5 py-4 bg-surface-container-low border-b border-outline-variant/10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-on-surface text-sm">Guest User</p>
                        <p className="text-xs text-on-surface-variant">Vignan University</p>
                      </div>
                    </div>
                  </div>

                  {/* Order history summary */}
                  <div className="px-5 py-3 border-b border-outline-variant/10">
                    <p className="text-[10px] font-black uppercase tracking-widest text-outline mb-2">Recent Orders</p>
                    {orderHistory.length === 0 ? (
                      <p className="text-xs text-on-surface-variant py-1">No orders yet</p>
                    ) : (
                      orderHistory.slice(0, 2).map(o => (
                        <div key={o.id} className="flex items-center justify-between py-1.5">
                          <div>
                            <p className="text-xs font-bold text-on-surface">{o.id}</p>
                            <p className="text-[10px] text-on-surface-variant">{o.items.length} item{o.items.length > 1 ? 's' : ''} · {o.date}</p>
                          </div>
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                            o.status === 'completed' ? 'bg-green-100 text-green-700' :
                            o.status === 'ready' ? 'bg-blue-100 text-blue-700' :
                            'bg-orange-100 text-orange-700'
                          }`}>
                            {o.status}
                          </span>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Actions */}
                  <div className="py-2">
                    <button
                      onClick={() => { setShowProfile(false); onViewOrders?.(); }}
                      className="w-full flex items-center gap-3 px-5 py-3 text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors text-left"
                    >
                      <Package className="w-4 h-4 text-outline" />
                      My Orders
                    </button>
                    <button
                      onClick={() => { setShowProfile(false); onNavigate('contact'); }}
                      className="w-full flex items-center gap-3 px-5 py-3 text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors text-left"
                    >
                      <HelpCircle className="w-4 h-4 text-outline" />
                      Help & Support
                    </button>
                    <button
                      className="w-full flex items-center gap-3 px-5 py-3 text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors text-left"
                    >
                      <Settings className="w-4 h-4 text-outline" />
                      Settings
                    </button>
                  </div>

                  <div className="border-t border-outline-variant/10 py-2">
                    <button
                      onClick={() => { setShowProfile(false); onNavigate('login'); }}
                      className="w-full flex items-center gap-3 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
