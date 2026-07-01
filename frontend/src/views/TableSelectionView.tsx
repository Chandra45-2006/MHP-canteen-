import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Users, Clock, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { View } from '../App';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

interface Table {
  id: string;
  number: string;
  zone: 'Family Zone' | 'Couple Zone' | 'Window Zone';
  capacity: number;
  isAvailable: boolean;
  isSelected?: boolean;
  position: { row: number; col: number };
}

interface TableReservationViewProps {
  onBack: () => void;
  onNavigate: (view: View) => void;
  notifications: any[];
  unreadCount: number;
  orderHistory: any[];
  onMarkAllRead: () => void;
}

export default function TableReservationView({
  onBack,
  onNavigate,
  notifications,
  unreadCount,
  orderHistory,
  onMarkAllRead
}: TableReservationViewProps) {
  const [selectedZone, setSelectedZone] = useState<'Available' | 'Occupied' | 'Selected'>('Available');
  const [tables, setTables] = useState<Table[]>([]);
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [reservationData, setReservationData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: '12:45 PM',
    partySize: 4,
    userName: 'Guest User'
  });
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    fetchTables();
  }, [reservationData.date, reservationData.time, reservationData.partySize]);

  const fetchTables = async () => {
    console.log('Fetching tables with params:', {
      date: reservationData.date,
      time: reservationData.time,
      partySize: reservationData.partySize
    });
    try {
      const response = await fetch(`http://localhost:5000/api/tables?date=${reservationData.date}&time=${reservationData.time}&partySize=${reservationData.partySize}`);
      const result = await response.json();
      console.log('Tables API response:', result);
      if (result.success) {
        setTables(result.data.tables);
        console.log('Tables loaded:', result.data.tables.length);
      }
    } catch (error) {
      console.error('Error fetching tables:', error);
      // Set fallback tables if API fails
      console.log('Using fallback tables');
      setTables([
        { id: '1', number: 'F01', zone: 'Family Zone', capacity: 4, isAvailable: true, position: { row: 1, col: 1 } },
        { id: '2', number: 'F02', zone: 'Family Zone', capacity: 6, isAvailable: false, position: { row: 1, col: 2 } },
        { id: '3', number: 'F03', zone: 'Family Zone', capacity: 4, isAvailable: true, position: { row: 1, col: 3 } },
        { id: '4', number: 'F04', zone: 'Family Zone', capacity: 2, isAvailable: true, position: { row: 1, col: 4 } },
        { id: '5', number: 'F05', zone: 'Family Zone', capacity: 4, isAvailable: true, position: { row: 1, col: 5 } },
        { id: '6', number: 'C01', zone: 'Couple Zone', capacity: 4, isAvailable: true, position: { row: 2, col: 1 } },
        { id: '7', number: 'C02', zone: 'Couple Zone', capacity: 4, isAvailable: false, position: { row: 2, col: 2 } },
        { id: '8', number: 'C03', zone: 'Couple Zone', capacity: 6, isAvailable: true, position: { row: 2, col: 3 } },
        { id: '9', number: 'C04', zone: 'Couple Zone', capacity: 2, isAvailable: true, position: { row: 2, col: 4 } },
        { id: '10', number: 'W01', zone: 'Window Zone', capacity: 2, isAvailable: true, position: { row: 3, col: 1 } },
        { id: '11', number: 'W02', zone: 'Window Zone', capacity: 4, isAvailable: true, position: { row: 3, col: 2 } },
        { id: '12', number: 'W03', zone: 'Window Zone', capacity: 2, isAvailable: false, position: { row: 3, col: 3 } },
        { id: '13', number: 'W04', zone: 'Window Zone', capacity: 2, isAvailable: true, position: { row: 3, col: 4 } },
        { id: '14', number: 'W05', zone: 'Window Zone', capacity: 6, isAvailable: true, position: { row: 3, col: 5 } },
      ]);
    }
  };

  const handleTableSelect = (table: Table) => {
    console.log('Table clicked:', table);
    if (table.isAvailable) {
      setSelectedTable(table);
      setTables(prev => prev.map(t => ({
        ...t,
        isSelected: t.id === table.id
      })));
    } else {
      console.log('Table is not available');
    }
  };

  const handleReservation = async () => {
    console.log('Confirm button clicked, selected table:', selectedTable);
    if (!selectedTable) {
      console.log('No table selected');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tableId: selectedTable.id,
          userName: reservationData.userName,
          date: reservationData.date,
          time: reservationData.time,
          partySize: reservationData.partySize,
          duration: 120
        }),
      });

      const result = await response.json();
      console.log('Reservation response:', result);
      if (result.success) {
        setShowConfirmation(true);
        // Redirect to payment after short delay
        setTimeout(() => {
          onNavigate('payment');
        }, 1500);
      }
    } catch (error) {
      console.error('Error making reservation:', error);
    }
  };

  const getTablesByZone = (zone: string) => {
    return tables.filter(table => table.zone === zone);
  };

  const getFilteredTables = () => {
    if (selectedZone === 'Available') {
      return tables.filter(table => table.isAvailable);
    } else if (selectedZone === 'Occupied') {
      return tables.filter(table => !table.isAvailable);
    } else if (selectedZone === 'Selected') {
      return tables.filter(table => table.isSelected);
    }
    return tables;
  };

  const renderTable = (table: Table) => {
    const isSelected = table.isSelected;
    const isAvailable = table.isAvailable;
    
    return (
      <motion.div
        key={table.id}
        whileHover={isAvailable ? { scale: 1.05 } : {}}
        whileTap={isAvailable ? { scale: 0.95 } : {}}
        onClick={() => handleTableSelect(table)}
        className={`
          relative w-20 h-20 rounded-lg border-2 cursor-pointer transition-all duration-200
          flex items-center justify-center text-sm font-semibold
          ${isSelected 
            ? 'bg-primary text-white border-primary shadow-lg' 
            : isAvailable 
              ? 'bg-white border-gray-200 hover:border-primary text-gray-700' 
              : 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
          }
        `}
      >
        <div className="text-center">
          <div className="text-xs font-bold">{table.number}</div>
          <div className="flex items-center justify-center mt-1">
            <Users className="w-3 h-3 mr-1" />
            <span className="text-xs">{table.capacity}</span>
          </div>
        </div>
        
        {isSelected && (
          <div className="absolute -top-2 -right-2">
            <CheckCircle className="w-5 h-5 text-white bg-primary rounded-full" />
          </div>
        )}
      </motion.div>
    );
  };

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-surface">
        <NavBar 
          notifications={notifications}
          unreadCount={unreadCount}
          orderHistory={orderHistory}
          onMarkAllRead={onMarkAllRead}
          onNavigate={onNavigate}
        />
        
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-md mx-auto bg-white rounded-2xl p-8 text-center shadow-lg">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Table Reserved!</h2>
            <p className="text-gray-600 mb-6">
              Your table {selectedTable?.number} in {selectedTable?.zone} has been successfully reserved.
            </p>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
              <div className="flex items-center mb-2">
                <Calendar className="w-4 h-4 text-gray-500 mr-2" />
                <span className="text-sm text-gray-700">{reservationData.date}</span>
              </div>
              <div className="flex items-center mb-2">
                <Clock className="w-4 h-4 text-gray-500 mr-2" />
                <span className="text-sm text-gray-700">{reservationData.time}</span>
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 text-gray-500 mr-2" />
                <span className="text-sm text-gray-700">{reservationData.partySize} persons</span>
              </div>
            </div>
            
            <button
              onClick={() => onNavigate('payment')}
              className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors"
            >
              Proceed to Payment
            </button>
          </div>
        </div>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <NavBar 
        notifications={notifications}
        unreadCount={unreadCount}
        orderHistory={orderHistory}
        onMarkAllRead={onMarkAllRead}
        onNavigate={onNavigate}
      />
      
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => {
              console.log('Back button clicked');
              onBack();
            }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors mr-3"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Choose Your Table</h1>
            <p className="text-gray-600">Pick your favorite spot in the canteen for a comfortable dining experience.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Table Layout */}
          <div className="lg:col-span-2">
            {/* Zone Filters */}
            <div className="flex gap-2 mb-6">
              {['Available', 'Occupied', 'Selected'].map((zone) => (
                <button
                  key={zone}
                  onClick={() => {
                    console.log('Filter clicked:', zone);
                    setSelectedZone(zone as any);
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedZone === zone
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {zone}
                </button>
              ))}
            </div>

            {/* Family Zone */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-primary" />
                Family Zone - 2 seats
              </h3>
              <div className="grid grid-cols-5 gap-4">
                {getFilteredTables().filter(table => table.zone === 'Family Zone').map(renderTable)}
              </div>
            </div>

            {/* Couple Zone */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-primary" />
                Couple Zone - 4 seats
              </h3>
              <div className="grid grid-cols-5 gap-4">
                {getFilteredTables().filter(table => table.zone === 'Couple Zone').map(renderTable)}
              </div>
            </div>

            {/* Window Zone */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-primary" />
                Window Zone - 6 seats
              </h3>
              <div className="grid grid-cols-5 gap-4">
                {getFilteredTables().filter(table => table.zone === 'Window Zone').map(renderTable)}
              </div>
            </div>

            {/* Legend */}
            <div className="bg-white rounded-lg p-4 border">
              <h4 className="font-semibold text-gray-900 mb-3">Legend</h4>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-white border-2 border-gray-200 rounded mr-2"></div>
                  <span className="text-sm text-gray-600">Available</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-gray-100 border-2 border-gray-200 rounded mr-2"></div>
                  <span className="text-sm text-gray-600">Occupied</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-primary border-2 border-primary rounded mr-2"></div>
                  <span className="text-sm text-gray-600">Selected</span>
                </div>
              </div>
            </div>
          </div>

          {/* Reservation Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 border sticky top-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Reservation Summary</h3>
              
              {selectedTable ? (
                <div className="mb-6">
                  <div className="bg-primary/10 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-primary mb-2">Selected Table</h4>
                    <p className="text-sm text-gray-700">{selectedTable.zone} Area</p>
                    <p className="text-lg font-bold text-gray-900">{selectedTable.number}</p>
                  </div>
                </div>
              ) : (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg text-center">
                  <p className="text-gray-500">Select a table to continue</p>
                </div>
              )}

              {/* Reservation Details */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Users className="w-4 h-4 inline mr-1" />
                    Seating Capacity
                  </label>
                  <select
                    value={reservationData.partySize}
                    onChange={(e) => setReservationData(prev => ({ ...prev, partySize: parseInt(e.target.value) }))}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value={2}>2 Persons</option>
                    <option value={4}>4 Persons</option>
                    <option value={6}>6 Persons</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    Pickup Frequency
                  </label>
                  <p className="text-sm text-gray-600">~12 meters</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Clock className="w-4 h-4 inline mr-1" />
                    Booking Slot
                  </label>
                  <p className="text-sm text-gray-600">Today, {reservationData.time}</p>
                </div>
              </div>

              {/* Special Features */}
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-blue-900 mb-2">Free Wi-Fi at Window Seats</h4>
                <p className="text-sm text-blue-700">Window zone customers get priority access to high-speed fiber.</p>
              </div>

              {/* Confirm Button */}
              <button
                onClick={handleReservation}
                disabled={!selectedTable}
                className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                  selectedTable
                    ? 'bg-primary text-white hover:bg-primary-light'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Confirm Table & Checkout →
              </button>

              <p className="text-xs text-gray-500 text-center mt-3">
                By proceeding, you agree to our Terms of Service
              </p>

              {/* User Info */}
              <div className="mt-6 pt-4 border-t">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                    <Users className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Authenticated as Guest User</p>
                    <p className="text-xs text-gray-500">Your order will be linked to ID: #MHP-9821</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
