import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Users, Clock, MapPin, CheckCircle, Wifi } from 'lucide-react';
import { View } from '../App';
import { tablesApi, Table, authStore } from '../api/client';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

interface TableReservationViewProps {
  onBack: () => void;
  onNavigate: (view: View) => void;
  onTableSelect: (table: Table) => void;
  notifications: any[];
  unreadCount: number;
  orderHistory: any[];
  onMarkAllRead: () => void;
}

export default function TableReservationView({
  onBack,
  onNavigate,
  onTableSelect,
  notifications,
  unreadCount,
  orderHistory,
  onMarkAllRead,
}: TableReservationViewProps) {
  const [tables, setTables] = useState<Table[]>([]);
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [loading, setLoading] = useState(true);
  const [partySize, setPartySize] = useState(2);
  const currentUser = authStore.getUser();

  useEffect(() => {
    setLoading(true);
    tablesApi.getTables()
      .then(res => {
        const list: Table[] = (res as any).tables || (res as any).data?.tables || [];
        setTables(list);
      })
      .catch(() => {
        // Fallback static tables
        setTables([
          { id: 'f1', number: 'F01', zone: 'Family Zone', capacity: 4, status: 'available', proximity: '~8 meters' },
          { id: 'f2', number: 'F02', zone: 'Family Zone', capacity: 6, status: 'available', proximity: '~10 meters' },
          { id: 'f3', number: 'F03', zone: 'Family Zone', capacity: 4, status: 'available', proximity: '~12 meters' },
          { id: 'f4', number: 'F04', zone: 'Family Zone', capacity: 2, status: 'available', proximity: '~6 meters' },
          { id: 'f5', number: 'F05', zone: 'Family Zone', capacity: 4, status: 'available', proximity: '~8 meters' },
          { id: 'c1', number: 'C01', zone: 'Couple Zone', capacity: 4, status: 'available', proximity: '~5 meters' },
          { id: 'c2', number: 'C02', zone: 'Couple Zone', capacity: 4, status: 'available', proximity: '~7 meters' },
          { id: 'c3', number: 'C03', zone: 'Couple Zone', capacity: 6, status: 'available', proximity: '~9 meters' },
          { id: 'c4', number: 'C04', zone: 'Couple Zone', capacity: 2, status: 'available', proximity: '~4 meters' },
          { id: 'w1', number: 'W01', zone: 'Window Zone', capacity: 2, status: 'available', proximity: '~10 meters' },
          { id: 'w2', number: 'W02', zone: 'Window Zone', capacity: 4, status: 'available', proximity: '~11 meters' },
          { id: 'w3', number: 'W03', zone: 'Window Zone', capacity: 2, status: 'available', proximity: '~12 meters' },
          { id: 'w4', number: 'W04', zone: 'Window Zone', capacity: 2, status: 'available', proximity: '~12 meters' },
          { id: 'w5', number: 'W05', zone: 'Window Zone', capacity: 6, status: 'available', proximity: '~13 meters' },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleConfirm = () => {
    if (!selectedTable) return;
    // Pass table back to App and navigate to cart
    onTableSelect(selectedTable);
    onNavigate('cart');
  };

  const zones: Array<Table['zone']> = ['Family Zone', 'Couple Zone', 'Window Zone'];

  return (
    <div className="min-h-screen bg-surface">
      <NavBar
        notifications={notifications}
        unreadCount={unreadCount}
        orderHistory={orderHistory}
        onMarkAllRead={onMarkAllRead}
        onNavigate={onNavigate}
      />

      <div className="max-w-7xl mx-auto px-4 py-8 pt-24">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-xl transition-colors mr-3">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-on-surface">Choose Your Table</h1>
            <p className="text-sm text-on-surface-variant mt-0.5">Pick your favourite spot for a comfortable dining experience</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Table Grid */}
          <div className="lg:col-span-2 space-y-8">
            {loading ? (
              <div className="py-20 text-center text-outline">
                <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-sm font-semibold">Loading tables...</p>
              </div>
            ) : (
              zones.map(zone => {
                const zoneTables = tables.filter(t => t.zone === zone);
                if (zoneTables.length === 0) return null;
                return (
                  <div key={zone}>
                    <h3 className="text-base font-bold text-on-surface mb-4 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      {zone}
                    </h3>
                    <div className="grid grid-cols-5 gap-3">
                      {zoneTables.map(table => {
                        const isAvailable = table.status === 'available';
                        const isSelected = selectedTable?.id === table.id || selectedTable?.number === table.number;
                        return (
                          <motion.button
                            key={table.id}
                            whileHover={isAvailable ? { scale: 1.05 } : {}}
                            whileTap={isAvailable ? { scale: 0.95 } : {}}
                            onClick={() => isAvailable && setSelectedTable(table)}
                            className={`relative w-20 h-20 rounded-xl border-2 flex flex-col items-center justify-center text-xs font-bold transition-all ${
                              isSelected
                                ? 'bg-primary text-white border-primary shadow-lg'
                                : isAvailable
                                  ? 'bg-white border-gray-200 hover:border-primary text-gray-700'
                                  : 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
                            }`}
                          >
                            <span>{table.number}</span>
                            <div className="flex items-center gap-0.5 mt-1">
                              <Users className="w-3 h-3" />
                              <span>{table.capacity}</span>
                            </div>
                            {isSelected && (
                              <div className="absolute -top-2 -right-2">
                                <CheckCircle className="w-5 h-5 text-white bg-primary rounded-full" />
                              </div>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}

            {/* Legend */}
            <div className="bg-white rounded-xl p-4 border border-outline-variant/20 flex items-center gap-6 text-sm">
              <span className="font-bold text-on-surface">Legend</span>
              <div className="flex items-center gap-2"><div className="w-4 h-4 bg-white border-2 border-gray-200 rounded" /><span className="text-gray-600">Available</span></div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 bg-gray-100 border-2 border-gray-200 rounded" /><span className="text-gray-600">Occupied</span></div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 bg-primary border-2 border-primary rounded" /><span className="text-gray-600">Selected</span></div>
            </div>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 border border-outline-variant/20 shadow-ambient sticky top-24 space-y-5">
              <h3 className="text-lg font-bold text-on-surface">Reservation Summary</h3>

              {selectedTable ? (
                <div className="bg-primary/10 rounded-xl p-4">
                  <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Selected Table</p>
                  <p className="text-sm text-gray-600">{selectedTable.zone} Area</p>
                  <p className="text-2xl font-black text-on-surface">{selectedTable.number}</p>
                </div>
              ) : (
                <div className="bg-gray-50 rounded-xl p-4 text-center text-sm text-gray-500">
                  Select a table to continue
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1.5">
                    <Users className="w-3.5 h-3.5 inline mr-1" />Seating Capacity
                  </label>
                  <select
                    value={partySize}
                    onChange={e => setPartySize(Number(e.target.value))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  >
                    <option value={2}>2 Persons</option>
                    <option value={4}>4 Persons</option>
                    <option value={6}>6 Persons</option>
                  </select>
                </div>

                {selectedTable && (
                  <>
                    <div>
                      <p className="text-xs font-bold text-gray-500 mb-1">
                        <MapPin className="w-3.5 h-3.5 inline mr-1" />Pickup Frequency
                      </p>
                      <p className="text-sm text-gray-700">{selectedTable.proximity}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 mb-1">
                        <Clock className="w-3.5 h-3.5 inline mr-1" />Booking Slot
                      </p>
                      <p className="text-sm text-gray-700">Today, {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  </>
                )}
              </div>

              {selectedTable?.zone === 'Window Zone' && (
                <div className="bg-blue-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Wifi className="w-4 h-4 text-blue-600" />
                    <h4 className="font-bold text-blue-900 text-sm">Free Wi-Fi at Window Seats</h4>
                  </div>
                  <p className="text-xs text-blue-700">Window zone customers get priority access to high-speed fiber.</p>
                </div>
              )}

              <button
                onClick={handleConfirm}
                disabled={!selectedTable}
                className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
                  selectedTable
                    ? 'bg-primary text-white hover:bg-primary/90 active:scale-[0.98] shadow-sm'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Confirm Table & Checkout →
              </button>

              <p className="text-xs text-gray-400 text-center">By proceeding, you agree to our Terms of Service</p>

              <div className="pt-3 border-t border-gray-100 flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface">
                    {currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Guest User'}
                  </p>
                  <p className="text-[11px] text-gray-500">{currentUser?.email || 'Not logged in'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
