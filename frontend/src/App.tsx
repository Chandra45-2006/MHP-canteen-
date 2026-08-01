import React, { useState, useEffect } from 'react';
import { FoodItem, CartItem } from './types';
import { ordersApi, tablesApi, authStore, Order, CreateOrderRequest, Table, AuthUser } from './api/client';
import { InvoiceGenerator } from './utils/invoiceGenerator';
import LoginView from './views/LoginView';
import MenuView from './views/MenuView';
import CartView from './views/CartView';
import TableSelectionView from './views/TableSelectionView';
import PaymentView from './views/PaymentView';
import ConfirmationView from './views/ConfirmationView';
import StatusView from './views/StatusView';
import ContactView from './views/ContactView';
import AboutView from './views/AboutView';
import PrivacyView from './views/PrivacyView';
import TermsView from './views/TermsView';
import AdminLoginView from './views/AdminLoginView';
import AdminView from './views/AdminView';
import ResetPasswordView from './views/ResetPasswordView';

export type View =
  | 'login' | 'menu' | 'cart' | 'table-selection' | 'payment'
  | 'confirmation' | 'status' | 'contact'
  | 'about' | 'privacy' | 'terms'
  | 'admin-login' | 'admin' | 'forgot-password';

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'order' | 'promo' | 'system';
}

export interface OrderHistory {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: 'completed' | 'preparing' | 'ready';
}

export default function App() {
  const [currentView, setCurrentView] = useState<View>('login');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authStore.getUser());
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!authStore.getToken());
  const [orderedItems, setOrderedItems] = useState<CartItem[]>([]);
  const [preOrderTime, setPreOrderTime] = useState<string>('');
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [orderHistory, setOrderHistory] = useState<OrderHistory[]>([]);
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [currentOrderId, setCurrentOrderId] = useState<string | null>(null);

  // Auto-navigate to menu if already logged in
  useEffect(() => {
    if (isLoggedIn && currentView === 'login') {
      setCurrentView('menu');
    }
  }, []);

  // Load order history when logged in
  useEffect(() => {
    if (isLoggedIn && currentUser) {
      ordersApi.getOrders().then(response => {
        const history: OrderHistory[] = response.orders.map((order: any) => ({
          id: order.orderId || order.id,
          items: order.items,
          total: order.total,
          date: new Date(order.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' +
                new Date(order.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          status: order.status === 'completed' ? 'completed' : 'preparing'
        }));
        setOrderHistory(history);
      }).catch(() => {});
    }
  }, [isLoggedIn, currentUser]);

  const handleLogin = (user: AuthUser) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    setCurrentView('menu');
  };

  const handleLogout = () => {
    authStore.clearToken();
    authStore.clearUser();
    setCurrentUser(null);
    setIsLoggedIn(false);
    setCart([]);
    setOrderHistory([]);
    setCurrentView('login');
  };

  const handleAddToCart = (item: FoodItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) return { ...item, quantity: Math.max(1, item.quantity + delta) };
      return item;
    }));
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleConfirmPayment = async (method: 'upi' | 'counter' = 'upi') => {
    const items = [...cart];
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

    try {
      // Create order on backend
      const orderData: CreateOrderRequest = {
        userId: currentUser?.id,
        items,
        paymentMethod: method,
        preOrderTime: preOrderTime || undefined,
        tableId: selectedTable?.id,
      };

      const order = await ordersApi.createOrder(orderData);
      setCurrentOrderId(order.id);

      // Reserve table if a table was selected
      if (selectedTable) {
        try {
          // Create table reservation
          await tablesApi.reserveTable({
            orderId: order.id,
            tableId: selectedTable.id,
            userId: currentUser?.id || '',
          });
        } catch (tableErr) {
          console.error('Failed to reserve table:', tableErr);
        }
      }

      // Save to local order history
      setOrderHistory(prev => [{
        id: order.id,
        items,
        total: order.total,
        date: now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + timeStr,
        status: 'preparing'
      }, ...prev]);

      // Add notifications
      setNotifications(prev => [
        {
          id: Date.now().toString(),
          title: 'Order Placed!',
          message: `Your order ${order.id} has been placed. Estimated ready in 12 min.`,
          time: timeStr,
          read: false,
          type: 'order'
        },
        ...prev
      ]);

      setOrderedItems(items);
      setCart([]);
      setCurrentView('confirmation');
    } catch (err) {
      console.error('Failed to create order:', err);
      alert('Failed to place order. Please check your connection and try again.');
    }
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal =
    cart.reduce((acc, item) => acc + item.price * item.quantity, 0) +
    (cart.length > 0 ? 20 : 0) +
    cart.reduce((acc, item) => acc + item.price * item.quantity, 0) * 0.05;

  const unreadCount = notifications.filter(n => !n.read).length;
  const goBack = () => setCurrentView('menu');

  const sharedNavProps = {
    notifications,
    unreadCount,
    orderHistory,
    onMarkAllRead: markAllNotificationsRead,
    onNavigate: (v: View) => setCurrentView(v),
  };

  const renderView = () => {
    // Guard: non-admin views require login
    const publicViews: View[] = ['login', 'admin-login', 'contact', 'about', 'privacy', 'terms', 'forgot-password'];
    if (!isLoggedIn && !publicViews.includes(currentView)) {
      return <LoginView onLogin={handleLogin} onAdminLogin={() => setCurrentView('admin-login')} onForgotPassword={() => setCurrentView('forgot-password')} />;
    }

    switch (currentView) {
      case 'login':
        return <LoginView onLogin={handleLogin} onAdminLogin={() => setCurrentView('admin-login')} onForgotPassword={() => setCurrentView('forgot-password')} />;
      case 'menu':
        return (
          <MenuView
            onAddToCart={handleAddToCart}
            cartCount={cartCount}
            onViewCart={() => setCurrentView('cart')}
            onViewOrders={() => setCurrentView('status')}
            {...sharedNavProps}
          />
        );
      case 'cart':
        return (
          <CartView
            items={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemove={handleRemoveFromCart}
            onCheckout={() => setCurrentView('payment')}
            onBack={goBack}
            onPreOrderTime={setPreOrderTime}
            selectedTable={selectedTable}
            onTableSelect={setSelectedTable}
            onNavigateToTableSelection={() => setCurrentView('table-selection')}
            {...sharedNavProps}
          />
        );
      case 'table-selection':
        return (
          <TableSelectionView
            onBack={() => setCurrentView('cart')}
            onNavigate={(view) => setCurrentView(view)}
            onTableSelect={(table) => setSelectedTable(table)}
            {...sharedNavProps}
          />
        );
      case 'payment':
        return (
          <PaymentView
            total={cartTotal}
            items={cart}
            preOrderTime={preOrderTime}
            onConfirm={handleConfirmPayment}
            onBack={() => setCurrentView('cart')}
            {...sharedNavProps}
          />
        );
      case 'confirmation':
        return (
          <ConfirmationView
            orderedItems={orderedItems}
            onTrackOrder={() => setCurrentView('status')}
            onContinueShopping={goBack}
            {...sharedNavProps}
          />
        );
      case 'status':
        return <StatusView orderedItems={orderedItems} onBack={goBack} {...sharedNavProps} />;
      case 'contact':
        return <ContactView onBack={goBack} />;
      case 'about':
        return <AboutView onBack={goBack} />;
      case 'privacy':
        return <PrivacyView onBack={goBack} />;
      case 'terms':
        return <TermsView onBack={goBack} />;
      case 'admin-login':
        return <AdminLoginView
          onAdminLogin={() => {
            const user = authStore.getUser();
            if (user) { setCurrentUser(user); setIsLoggedIn(true); }
            setCurrentView('admin');
          }}
          onBack={() => setCurrentView('login')}
        />;
      case 'admin':
        return <AdminView onLogout={handleLogout} />;
      case 'forgot-password':
        return <ResetPasswordView
          onBack={() => setCurrentView('login')}
          onSuccess={() => setCurrentView('login')}
        />;
      default:
        return <LoginView onLogin={handleLogin} onForgotPassword={() => setCurrentView('forgot-password')} />;
    }
  };

  return <div className="antialiased">{renderView()}</div>;
}
