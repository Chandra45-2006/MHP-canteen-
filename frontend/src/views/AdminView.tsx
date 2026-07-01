import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard, UtensilsCrossed, ShoppingBag, Users,
  TrendingUp, Clock, CheckCircle2, XCircle, ChefHat,
  LogOut, Bell, Plus, Pencil, Trash2, Search, Filter,
  IndianRupee, Package, ArrowUpRight, RefreshCw, X, Save,
  Eye, BarChart3, Table2, AlertCircle
} from 'lucide-react';
import { ordersApi, tablesApi, Order } from '../api/client';
import { FOOD_ITEMS, CATEGORIES } from '../mockData';
import { FoodItem } from '../types';

type AdminTab = 'dashboard' | 'orders' | 'menu' | 'tables';

const STATUS_COLORS: Record<string, string> = {
  pending:   'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  preparing: 'bg-orange-100 text-orange-700',
  ready:     'bg-green-100 text-green-700',
  completed: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-600',
};

const STATUS_STEPS: Order['status'][] = ['pending', 'confirmed', 'preparing', 'ready', 'completed'];

interface AdminViewProps {
  onLogout: () => void;
}

export default function AdminView({ onLogout }: AdminViewProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [orders, setOrders] = useState<Order[]>([]);
  const [menuItems, setMenuItems] = useState<FoodItem[]>(FOOD_ITEMS);
  const [loading, setLoading] = useState(false);
  const [ordersError, setOrdersError] = useState('');
  const [searchOrder, setSearchOrder] = useState('');
  const [filterStatus, setFilterStatus] = useState<Order['status'] | 'all'>('all');
  const [editItem, setEditItem] = useState<FoodItem | null>(null);
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [newItem, setNewItem] = useState<Partial<FoodItem>>({ isVeg: true, category: 'Breakfast', rating: 4.0, reviewCount: 0 });
  const [statusUpdating, setStatusUpdating] = useState<string | null>(null);
  const [tables, setTables] = useState<any[]>([]);
  const [tablesLoading, setTablesLoading] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    setOrdersError('');
    try {
      const res = await ordersApi.getAllOrders();
      // Normalize: backend returns orderId, frontend expects id
      const list = (res.orders || []).map((o: any) => ({
        ...o,
        id: o.orderId || o.id || o._id,
        userId: o.userId?._id || o.userId,
      }));
      setOrders(list);
    } catch (err: any) {
      setOrdersError(err.message || 'Failed to load orders');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const fetchTables = async () => {
    setTablesLoading(true);
    try {
      const res = await tablesApi.getTables();
      // API returns { success, data: { tables } } shape
      const tList = (res as any).data?.tables || (res as any).tables || [];
      setTables(tList);
    } catch {
      setTables([]);
    } finally {
      setTablesLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'tables') fetchTables();
  }, [activeTab]);

  // Dashboard stats
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const todayOrders = orders.length;
  const activeOrders = orders.filter(o => ['pending','confirmed','preparing'].includes(o.status)).length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;

  const advanceStatus = async (order: Order) => {
    const idx = STATUS_STEPS.indexOf(order.status as any);
    if (idx >= STATUS_STEPS.length - 1) return;
    const next = STATUS_STEPS[idx + 1];
    setStatusUpdating(order.id);
    try {
      await ordersApi.updateStatus(order.id, next);
      setOrders(prev => prev.map(o => o.id === order.id ? { ...o, status: next } : o));
    } catch {
      // silently fail
    } finally {
      setStatusUpdating(null);
    }
  };

  const cancelOrder = async (order: Order) => {
    if (!confirm(`Cancel order ${order.id}?`)) return;
    setStatusUpdating(order.id);
    try {
      await ordersApi.updateStatus(order.id, 'cancelled');
      setOrders(prev => prev.map(o => o.id === order.id ? { ...o, status: 'cancelled' } : o));
    } catch {
      alert('Failed to cancel order');
    } finally {
      setStatusUpdating(null);
    }
  };

  const filteredOrders = orders.filter(o => {
    const matchSearch = o.id.toLowerCase().includes(searchOrder.toLowerCase()) ||
      o.userId?.toLowerCase().includes(searchOrder.toLowerCase());
    const matchStatus = filterStatus === 'all' || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const saveEditItem = () => {
    if (!editItem) return;
    setMenuItems(prev => prev.map(i => i.id === editItem.id ? editItem : i));
    setEditItem(null);
  };

  const deleteItem = (id: string) => {
    if (confirm('Remove this item from menu?')) {
      setMenuItems(prev => prev.filter(i => i.id !== id));
    }
  };

  const addNewItem = () => {
    if (!newItem.name || !newItem.price) return;
    const item: FoodItem = {
      id: Date.now().toString(),
      name: newItem.name!,
      description: newItem.description || '',
      price: Number(newItem.price),
      image: newItem.image || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
      category: newItem.category || 'Snacks',
      rating: Number(newItem.rating) || 4.0,
      reviewCount: Number(newItem.reviewCount) || 0,
      isVeg: !!newItem.isVeg,
    };
    setMenuItems(prev => [item, ...prev]);
    setShowAddMenu(false);
    setNewItem({ isVeg: true, category: 'Breakfast', rating: 4.0, reviewCount: 0 });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col fixed h-full z-40 shadow-sm">
        <div className="px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <ChefHat className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-black text-sm text-on-surface">MHP Canteen</p>
              <p className="text-[10px] text-outline font-semibold uppercase tracking-wider">Admin Portal</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {([
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'orders',    icon: ShoppingBag,     label: 'Orders' },
            { id: 'menu',      icon: UtensilsCrossed, label: 'Menu Management' },
            { id: 'tables',    icon: Table2,          label: 'Tables' },
          ] as { id: AdminTab; icon: React.ElementType; label: string }[]).map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === item.id
                  ? 'bg-primary/10 text-primary'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="px-3 py-4 border-t border-gray-100">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="ml-64 flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-8 h-14 flex items-center justify-between sticky top-0 z-30">
          <h1 className="text-base font-bold text-on-surface capitalize">{activeTab}</h1>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-outline bg-gray-100 px-3 py-1 rounded-full">Admin</span>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Users className="w-4 h-4 text-white" />
            </div>
          </div>
        </header>

        <main className="flex-1 p-8">
          {/* ─── DASHBOARD ─── */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-5">
                {[
                  { label: 'Total Revenue', value: `₹${totalRevenue.toFixed(0)}`, icon: IndianRupee, color: 'bg-green-50 text-green-600', change: '+12%' },
                  { label: 'Today\'s Orders', value: todayOrders, icon: ShoppingBag, color: 'bg-blue-50 text-blue-600', change: `+${todayOrders}` },
                  { label: 'Active Orders', value: activeOrders, icon: Clock, color: 'bg-orange-50 text-orange-600', change: 'Live' },
                  { label: 'Completed', value: completedOrders, icon: CheckCircle2, color: 'bg-purple-50 text-purple-600', change: 'Today' },
                ].map(stat => (
                  <div key={stat.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-semibold text-gray-500">{stat.label}</span>
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${stat.color}`}>
                        <stat.icon className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-2xl font-black text-on-surface">{stat.value}</p>
                    <p className="text-xs font-semibold text-green-600 mt-1 flex items-center gap-0.5">
                      <ArrowUpRight className="w-3 h-3" />{stat.change}
                    </p>
                  </div>
                ))}
              </div>

              {/* Recent orders table */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="font-bold text-on-surface flex items-center gap-2">
                    <Package className="w-4 h-4 text-primary" /> Recent Orders
                  </h2>
                  <button onClick={fetchOrders} className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline">
                    <RefreshCw className="w-3 h-3" /> Refresh
                  </button>
                </div>
                {loading ? (
                  <div className="py-16 text-center text-gray-400">
                    <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    <p className="text-sm font-semibold">Loading orders...</p>
                  </div>
                ) : ordersError ? (
                  <div className="py-16 text-center text-red-400">
                    <AlertCircle className="w-10 h-10 mx-auto mb-3 opacity-60" />
                    <p className="font-semibold">{ordersError}</p>
                    <button onClick={fetchOrders} className="mt-3 text-xs font-bold text-primary hover:underline">Retry</button>
                  </div>
                ) : orders.length === 0 ? (
                  <div className="py-16 text-center text-gray-400">
                    <Package className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="font-semibold">No orders yet</p>
                    <p className="text-xs mt-1">Orders will appear here once customers place them</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                        <tr>
                          <th className="px-6 py-3 text-left">Order ID</th>
                          <th className="px-6 py-3 text-left">Customer</th>
                          <th className="px-6 py-3 text-left">Items</th>
                          <th className="px-6 py-3 text-left">Total</th>
                          <th className="px-6 py-3 text-left">Status</th>
                          <th className="px-6 py-3 text-left">Time</th>
                          <th className="px-6 py-3 text-left">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {orders.slice(0, 8).map(order => (
                          <tr key={order.id} className="hover:bg-gray-50/60 transition-colors">
                            <td className="px-6 py-3 font-bold text-primary">{order.id}</td>
                            <td className="px-6 py-3 text-gray-600">
                              <p className="font-semibold text-xs">{(order as any).userSnapshot?.firstName} {(order as any).userSnapshot?.lastName}</p>
                              <p className="text-[11px] text-gray-400">{(order as any).userSnapshot?.email}</p>
                            </td>
                            <td className="px-6 py-3 text-gray-600">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</td>
                            <td className="px-6 py-3 font-bold">₹{order.total.toFixed(0)}</td>
                            <td className="px-6 py-3">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-600'}`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="px-6 py-3 text-gray-500 text-xs">
                              {new Date(order.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                            </td>
                            <td className="px-6 py-3">
                              <div className="flex items-center gap-2">
                                {order.status !== 'completed' && order.status !== 'cancelled' && (
                                  <button
                                    onClick={() => advanceStatus(order)}
                                    disabled={statusUpdating === order.id}
                                    className="text-xs font-bold text-primary hover:underline disabled:opacity-50"
                                  >
                                    {statusUpdating === order.id ? '...' : 'Advance →'}
                                  </button>
                                )}
                                {order.status !== 'completed' && order.status !== 'cancelled' && (
                                  <button
                                    onClick={() => cancelOrder(order)}
                                    disabled={statusUpdating === order.id}
                                    className="text-xs font-bold text-red-500 hover:underline disabled:opacity-50"
                                  >
                                    Cancel
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ─── ORDERS ─── */}
          {activeTab === 'orders' && (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-3 items-center">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by order ID or user..."
                    value={searchOrder}
                    onChange={e => setSearchOrder(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="flex gap-2 flex-wrap">
                  {(['all', ...STATUS_STEPS] as (Order['status'] | 'all')[]).map(s => (
                    <button
                      key={s}
                      onClick={() => setFilterStatus(s)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-all capitalize ${
                        filterStatus === s ? 'bg-primary text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-primary/50'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <button onClick={fetchOrders} className="p-2.5 rounded-xl border border-gray-200 hover:border-primary/50 transition-all">
                  <RefreshCw className="w-4 h-4 text-gray-500" />
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                {filteredOrders.length === 0 ? (
                  <div className="py-16 text-center text-gray-400">
                    <AlertCircle className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="font-semibold">No orders found</p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-50">
                    {filteredOrders.map(order => (
                      <div key={order.id} className="p-5 hover:bg-gray-50/50 transition-colors">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="font-black text-primary">{order.id}</p>
                            <p className="text-xs font-semibold text-gray-700 mt-0.5">
                              {(order as any).userSnapshot?.firstName} {(order as any).userSnapshot?.lastName}
                              <span className="text-gray-400 font-normal ml-1">·</span>
                              <span className="text-gray-500 font-normal ml-1">{(order as any).userSnapshot?.email}</span>
                            </p>
                            <p className="text-xs text-gray-400 mt-0.5">
                              {new Date(order.createdAt).toLocaleString('en-IN')}
                              {order.paymentMethod && <span className="ml-2 capitalize">· {order.paymentMethod}</span>}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-600'}`}>
                              {order.status}
                            </span>
                            {order.status !== 'completed' && order.status !== 'cancelled' && (
                              <button
                                onClick={() => advanceStatus(order)}
                                disabled={statusUpdating === order.id}
                                className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary/90 disabled:opacity-50 transition-all"
                              >
                                {statusUpdating === order.id ? 'Updating...' : `✓ Mark ${STATUS_STEPS[STATUS_STEPS.indexOf(order.status as any) + 1] || ''}`}
                              </button>
                            )}
                            {order.status !== 'completed' && order.status !== 'cancelled' && (
                              <button
                                onClick={() => cancelOrder(order)}
                                disabled={statusUpdating === order.id}
                                className="px-3 py-1.5 bg-red-50 text-red-600 border border-red-200 rounded-lg text-xs font-bold hover:bg-red-100 disabled:opacity-50 transition-all"
                              >
                                ✕ Cancel
                              </button>
                            )}
                          </div>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {order.items.map((item, i) => (
                            <span key={i} className="flex items-center gap-1.5 bg-gray-100 rounded-lg px-2.5 py-1 text-xs font-semibold text-gray-700">
                              {item.name} × {item.quantity}
                            </span>
                          ))}
                        </div>
                        <div className="mt-2 text-right font-black text-on-surface">₹{order.total.toFixed(0)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ─── MENU MANAGEMENT ─── */}
          {activeTab === 'menu' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500 font-semibold">{menuItems.length} items in menu</p>
                <button
                  onClick={() => setShowAddMenu(true)}
                  className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-primary/90 transition-all"
                >
                  <Plus className="w-4 h-4" /> Add Item
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {menuItems.map(item => (
                  <div key={item.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group">
                    <div className="relative h-40 overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <div className="absolute top-2 left-2 flex gap-1.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black text-white ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`}>
                          {item.isVeg ? 'VEG' : 'NON-VEG'}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-black/50 text-white">{item.category}</span>
                      </div>
                      <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => setEditItem({ ...item })} className="w-7 h-7 rounded-lg bg-white/90 flex items-center justify-center shadow hover:bg-white transition-all">
                          <Pencil className="w-3.5 h-3.5 text-gray-700" />
                        </button>
                        <button onClick={() => deleteItem(item.id)} className="w-7 h-7 rounded-lg bg-white/90 flex items-center justify-center shadow hover:bg-red-50 transition-all">
                          <Trash2 className="w-3.5 h-3.5 text-red-500" />
                        </button>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-on-surface text-sm line-clamp-1">{item.name}</h4>
                        <span className="font-black text-primary ml-2 shrink-0">₹{item.price}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs font-semibold text-yellow-600">★ {item.rating}</span>
                        <span className="text-xs text-gray-400">{item.reviewCount} reviews</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─── TABLES ─── */}
          {activeTab === 'tables' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-on-surface flex items-center gap-2">
                  <Table2 className="w-4 h-4 text-primary" /> Canteen Tables
                </h2>
                <button onClick={fetchTables} className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline">
                  <RefreshCw className={`w-3 h-3 ${tablesLoading ? 'animate-spin' : ''}`} /> Refresh
                </button>
              </div>

              {/* Legend */}
              <div className="flex gap-4 mb-4 flex-wrap">
                {[
                  { color: 'bg-green-200 text-green-800', label: 'Available' },
                  { color: 'bg-red-200 text-red-800', label: 'Occupied' },
                  { color: 'bg-yellow-200 text-yellow-800', label: 'Reserved' },
                ].map(l => (
                  <span key={l.label} className={`px-3 py-1 rounded-full text-xs font-bold ${l.color}`}>{l.label}</span>
                ))}
              </div>

              {tablesLoading ? (
                <div className="py-16 text-center text-gray-400">
                  <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                  <p className="text-sm font-semibold">Loading tables...</p>
                </div>
              ) : tables.length === 0 ? (
                <div className="py-16 text-center text-gray-400">
                  <Table2 className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="font-semibold">No tables found</p>
                </div>
              ) : (
                <>
                  {/* Group by zone */}
                  {['Family Zone', 'Couple Zone', 'Window Zone'].map(zone => {
                    const zoneTables = tables.filter((t: any) => t.zone === zone);
                    if (zoneTables.length === 0) return null;
                    return (
                      <div key={zone} className="mb-6">
                        <h3 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-3">{zone}</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
                          {zoneTables.map((table: any) => {
                            const status = table.status || (table.isAvailable ? 'available' : 'occupied');
                            return (
                              <div key={table.id || table._id} className={`rounded-xl p-4 border-2 ${
                                status === 'available' ? 'border-green-200 bg-green-50' :
                                status === 'occupied'  ? 'border-red-200 bg-red-50' :
                                'border-yellow-200 bg-yellow-50'
                              }`}>
                                <p className="font-black text-sm">{table.number}</p>
                                <p className="text-[10px] text-gray-400 mt-0.5">Cap: {table.capacity}</p>
                                <span className={`mt-2 inline-block px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                                  status === 'available' ? 'bg-green-200 text-green-800' :
                                  status === 'occupied'  ? 'bg-red-200 text-red-800' :
                                  'bg-yellow-200 text-yellow-800'
                                }`}>
                                  {status}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          )}
        </main>
      </div>

      {/* ─── EDIT ITEM MODAL ─── */}
      <AnimatePresence>
        {editItem && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-on-surface">Edit Menu Item</h3>
                <button onClick={() => setEditItem(null)}><X className="w-5 h-5 text-gray-400" /></button>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Name', key: 'name', type: 'text' },
                  { label: 'Price (₹)', key: 'price', type: 'number' },
                  { label: 'Image URL', key: 'image', type: 'text' },
                  { label: 'Description', key: 'description', type: 'text' },
                ].map(field => (
                  <div key={field.key}>
                    <label className="text-xs font-bold text-gray-500 mb-1 block">{field.label}</label>
                    <input
                      type={field.type}
                      value={(editItem as any)[field.key] || ''}
                      onChange={e => setEditItem(prev => prev ? { ...prev, [field.key]: field.type === 'number' ? Number(e.target.value) : e.target.value } : prev)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                ))}
                <div className="flex items-center gap-3">
                  <label className="text-xs font-bold text-gray-500">Category</label>
                  <select
                    value={editItem.category}
                    onChange={e => setEditItem(prev => prev ? { ...prev, category: e.target.value } : prev)}
                    className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none"
                  >
                    {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
                  </select>
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-500">
                    <input type="checkbox" checked={editItem.isVeg} onChange={e => setEditItem(prev => prev ? { ...prev, isVeg: e.target.checked } : prev)} />
                    Veg
                  </label>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button onClick={() => setEditItem(null)} className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold hover:bg-gray-50">Cancel</button>
                <button onClick={saveEditItem} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary/90">
                  <Save className="w-3.5 h-3.5" /> Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── ADD ITEM MODAL ─── */}
      <AnimatePresence>
        {showAddMenu && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-on-surface">Add Menu Item</h3>
                <button onClick={() => setShowAddMenu(false)}><X className="w-5 h-5 text-gray-400" /></button>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Name *', key: 'name', type: 'text' },
                  { label: 'Price (₹) *', key: 'price', type: 'number' },
                  { label: 'Image URL', key: 'image', type: 'text' },
                  { label: 'Description', key: 'description', type: 'text' },
                ].map(field => (
                  <div key={field.key}>
                    <label className="text-xs font-bold text-gray-500 mb-1 block">{field.label}</label>
                    <input
                      type={field.type}
                      value={(newItem as any)[field.key] || ''}
                      onChange={e => setNewItem(prev => ({ ...prev, [field.key]: field.type === 'number' ? Number(e.target.value) : e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                ))}
                <div className="flex items-center gap-3">
                  <label className="text-xs font-bold text-gray-500">Category</label>
                  <select
                    value={newItem.category}
                    onChange={e => setNewItem(prev => ({ ...prev, category: e.target.value }))}
                    className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none"
                  >
                    {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
                  </select>
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-500">
                    <input type="checkbox" checked={!!newItem.isVeg} onChange={e => setNewItem(prev => ({ ...prev, isVeg: e.target.checked }))} />
                    Veg
                  </label>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button onClick={() => setShowAddMenu(false)} className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold hover:bg-gray-50">Cancel</button>
                <button onClick={addNewItem} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary/90">
                  <Plus className="w-3.5 h-3.5" /> Add Item
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
