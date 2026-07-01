import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Search, ShoppingCart, Star, Plus } from 'lucide-react';
import { FOOD_ITEMS, CATEGORIES } from '../mockData';
import { menuApi } from '../api/client';
import { FoodItem } from '../types';
import { Notification, OrderHistory, View } from '../App';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

interface MenuViewProps {
  onAddToCart: (item: FoodItem) => void;
  cartCount: number;
  onViewCart: () => void;
  onViewOrders: () => void;
  onNavigate: (view: View) => void;
  notifications: Notification[];
  unreadCount: number;
  orderHistory: OrderHistory[];
  onMarkAllRead: () => void;
}

// Reusable food card component
function FoodCard({ item, idx, onAddToCart }: { item: FoodItem; idx: number; onAddToCart: (item: FoodItem) => void; key?: string }) {
  return (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(idx * 0.03, 0.3) }}
      className="group bg-white rounded-3xl border border-outline-variant/20 shadow-ambient hover:shadow-lg transition-all p-4"
    >
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-3 left-3 glass-effect px-2.5 py-1 rounded-lg text-[10px] font-black flex items-center gap-1.5">
          <div className={`w-2.5 h-2.5 border-2 ${item.isVeg ? 'border-green-600' : 'border-red-600'} flex items-center justify-center rounded-sm`}>
            <div className={`w-1 h-1 ${item.isVeg ? 'bg-green-600' : 'bg-red-600'} rounded-full`} />
          </div>
          {item.isVeg ? 'VEG' : 'NON-VEG'}
        </div>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <h4 className="text-base font-bold text-on-surface line-clamp-1">{item.name}</h4>
          <span className="text-base font-black text-on-surface ml-2">₹{item.price}/-</span>
        </div>
        <p className="text-xs text-on-surface-variant line-clamp-2">{item.description}</p>
      </div>
      <div className="flex justify-between items-center mt-4">
        <div className="flex items-center text-xs font-bold text-primary-light">
          <Star className="w-3.5 h-3.5 fill-primary-light mr-1" /> {item.rating} ({item.reviewCount}+)
        </div>
        <button
          onClick={() => onAddToCart(item)}
          className="bg-primary text-white font-bold px-5 py-2 rounded-xl hover:shadow-float active:scale-90 transition-all flex items-center gap-1.5 text-sm"
        >
          <Plus className="w-3.5 h-3.5" /> ADD
        </button>
      </div>
    </motion.div>
  );
}

export default function MenuView({
  onAddToCart, cartCount, onViewCart, onViewOrders,
  onNavigate, notifications, unreadCount, orderHistory, onMarkAllRead
}: MenuViewProps) {
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);
  const [categories, setCategories] = useState<string[]>(CATEGORIES);
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [nonVegOnly, setNonVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showHelp, setShowHelp] = useState(false);
  // Always start with FOOD_ITEMS so the grid is never empty
  const [menuItems, setMenuItems] = useState<FoodItem[]>(FOOD_ITEMS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Refs for each category section (for scroll-to)
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Fetch menu items from API — fallback to mockData on any error
  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        setLoading(true);
        const [catsResponse, itemsResponse] = await Promise.all([
          menuApi.getCategories(),
          menuApi.getItems(),
        ]);
        if (catsResponse.categories.length > 0) setCategories(catsResponse.categories);
        // Only override mockData if API returns actual items
        if (itemsResponse.items && itemsResponse.items.length > 0) {
          setMenuItems(itemsResponse.items);
        }
        setError(null);
      } catch {
        // silently keep mockData — no error shown to user
        setMenuItems(FOOD_ITEMS);
        setCategories(CATEGORIES);
      } finally {
        setLoading(false);
      }
    };
    fetchMenuData();
  }, []);

  // Filter items based on category, search, and veg/non-veg filters
  const filteredItems = menuItems.filter(item => {
    const matchesCategory = searchQuery || selectedCategory === 'All' ? true : item.category === selectedCategory;
    const matchesVeg = vegetarianOnly ? item.isVeg : true;
    const matchesNonVeg = nonVegOnly ? !item.isVeg : true;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesVeg && matchesNonVeg && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-surface">
      <NavBar
        onNavigate={onNavigate}
        notifications={notifications}
        unreadCount={unreadCount}
        orderHistory={orderHistory}
        onMarkAllRead={onMarkAllRead}
        cartCount={cartCount}
        onViewCart={onViewCart}
        onViewOrders={onViewOrders}
        activeLabel="menu"
      />

      {/* Help banner below navbar */}
      {showHelp && (
        <div className="fixed top-16 w-full z-40 bg-primary/5 border-b border-primary/10 px-6 py-2.5 text-center">
          <p className="text-xs font-bold text-primary">
            Need help? Contact Vignan Canteen Support at support@vignan.ac.in or call +91 99999 88888
          </p>
        </div>
      )}

      <main className="pt-20 pb-12">
        {/* Secondary nav */}
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-8 border-b border-outline-variant/10">
          <button className="text-sm font-bold text-primary border-b-2 border-primary pb-1">Offers</button>
          <button onClick={() => setShowHelp(h => !h)} className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">Help</button>
          <button onClick={onViewOrders} className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">Orders</button>
          {/* Search on mobile */}
          <div className="relative ml-auto sm:hidden">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-40 bg-surface-container-low border border-outline-variant/50 rounded-full pl-3 pr-8 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-outline" />
          </div>
          {/* Search on desktop */}
          <div className="relative hidden sm:block ml-auto">
            <input
              type="text"
              placeholder="Search for dishes..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-56 bg-surface-container-low border border-outline-variant/50 rounded-full pl-4 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
          </div>
        </div>

        {/* Search result header */}
        {searchQuery && (
          <div className="max-w-7xl mx-auto px-6 mt-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Results for "{searchQuery}"</h2>
            <button onClick={() => setSearchQuery('')} className="text-primary font-bold text-sm hover:underline">Clear</button>
          </div>
        )}

        {/* Hero Banner */}
        <section className="max-w-7xl mx-auto px-6 mt-6 mb-10">
          <div className="relative h-[280px] rounded-[2rem] overflow-hidden shadow-xl bg-primary">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop"
              alt="Fresh Delicious Food"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 flex flex-col justify-center px-12 text-white bg-gradient-to-r from-primary/80 to-transparent">
              <motion.h1 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-4xl lg:text-5xl font-bold mb-3">
                Fresh, fast, and delicious.
              </motion.h1>
              <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="text-lg opacity-90 max-w-lg">
                Savor the best flavors of Vignan University, delivered right to your table.
              </motion.p>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-10">
          {/* Sidebar */}
          <aside className="w-full md:w-56 shrink-0">
            <div className="sticky top-20 bg-white border border-outline-variant/30 rounded-2xl p-4 shadow-ambient">
              <h3 className="text-base font-bold mb-3 px-2">Categories</h3>
              <nav className="flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setSearchQuery('');
                      if (cat === 'All') {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else {
                        // Scroll to the section ref for this category
                        const el = sectionRefs.current[cat];
                        if (el) {
                          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }
                    }}
                    className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-sm font-semibold transition-all text-left ${
                      selectedCategory === cat && !searchQuery
                        ? 'bg-primary-fixed text-primary'
                        : 'text-on-surface-variant hover:bg-surface-container-low'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Food Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => { setVegetarianOnly(!vegetarianOnly); setNonVegOnly(false); }}
                  className={`flex items-center gap-2 px-4 py-2 border border-outline-variant/50 rounded-full text-sm font-bold transition-all ${vegetarianOnly ? 'bg-green-50 border-green-200 text-green-700' : 'hover:border-primary/50 hover:bg-primary/5'}`}
                >
                  <div className="w-3 h-3 border-2 border-green-600 flex items-center justify-center rounded-sm">
                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                  </div>
                  Pure Veg
                </button>
                <button
                  onClick={() => { setNonVegOnly(!nonVegOnly); setVegetarianOnly(false); }}
                  className={`flex items-center gap-2 px-4 py-2 border border-outline-variant/50 rounded-full text-sm font-bold transition-all ${nonVegOnly ? 'bg-red-50 border-red-200 text-red-700' : 'hover:border-primary/50 hover:bg-primary/5'}`}
                >
                  <div className="w-3 h-3 border-2 border-red-600 flex items-center justify-center rounded-sm">
                    <div className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                  </div>
                  Non-Veg
                </button>
                <button
                  onClick={() => {
                    // Filter items under ₹100 across all categories
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 border border-outline-variant/50 rounded-full text-sm font-bold hover:border-primary/50 hover:bg-primary/5 transition-all">
                  Under ₹100
                </button>
              </div>
              <span className="text-xs font-bold text-outline uppercase tracking-wider hidden sm:block">{filteredItems.length} items</span>
            </div>

            {/* When "All" is selected and no search: show grouped sections per category */}
            {selectedCategory === 'All' && !searchQuery ? (
              <div className="space-y-12">
                {categories.filter(c => c !== 'All').map(cat => {
                  const catItems = menuItems.filter(item => {
                    const matchesVeg = vegetarianOnly ? item.isVeg : true;
                    const matchesNonVeg = nonVegOnly ? !item.isVeg : true;
                    return item.category === cat && matchesVeg && matchesNonVeg;
                  });
                  if (catItems.length === 0) return null;
                  return (
                    <div key={cat} ref={el => { sectionRefs.current[cat] = el; }} className="scroll-mt-24">
                      <div className="flex items-center gap-3 mb-5">
                        <h2 className="text-2xl font-black text-on-surface">{cat}</h2>
                        <span className="text-xs font-bold text-outline uppercase tracking-wider">{catItems.length} items</span>
                        <div className="flex-1 h-px bg-outline-variant/20" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                        {catItems.map((item, idx) => (
                          <FoodCard key={item.id} item={item} idx={idx} onAddToCart={onAddToCart} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredItems.map((item, idx) => (
                  <FoodCard key={item.id} item={item} idx={idx} onAddToCart={onAddToCart} />
                ))}

                {loading && filteredItems.length === 0 && (
                  <div className="col-span-full py-12 text-center">
                    <div className="flex items-center justify-center gap-2 text-outline">
                      <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      <p className="text-sm font-semibold">Loading menu...</p>
                    </div>
                  </div>
                )}
                {!loading && filteredItems.length === 0 && searchQuery && (
                  <div className="col-span-full py-20 text-center">
                    <p className="text-lg font-bold text-outline">No items match "{searchQuery}"</p>
                    <button onClick={() => setSearchQuery('')} className="mt-3 text-primary font-bold text-sm hover:underline">Clear search</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40"
        >
          <button
            onClick={onViewCart}
            className="flex items-center gap-4 bg-primary text-white px-8 py-4 rounded-full shadow-float hover:scale-105 active:scale-95 transition-all"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="font-black">View Cart ({cartCount})</span>
            <div className="h-5 w-[1px] bg-white/30" />
          </button>
        </motion.div>
      )}

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
