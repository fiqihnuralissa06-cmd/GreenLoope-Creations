import { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { APIProvider } from '@vis.gl/react-google-maps';
import { CheckCircle2 } from 'lucide-react';
import {
  CartItem,
  Product,
  UserAccount,
  UserRole,
  Order,
  OrderStatus,
  WasteCollectionPoint,
  WasteExchangeSubmission,
} from './types';
import {
  INITIAL_USERS,
  INITIAL_ORDERS,
  WASTE_COLLECTION_POINTS,
  PARTNER_OUTLETS,
  INITIAL_EXCHANGES,
  WASTE_PRICELIST,
} from './src/data/pangkalpinangData';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Catalog from './components/Catalog';
import MapAndWaste from './components/MapAndWaste';
import About from './components/About';
import Cart from './components/Cart';
import Contact from './components/Contact';
import RoleAndDataView from './components/RoleAndDataView';
import Footer from './components/Footer';

// Two-tier Google Maps quota defense at module root
(window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};
const origConsoleError = console.error;
console.error = (...args: unknown[]) => {
  origConsoleError.apply(console, args);
  const msg = args.map((a) => String(a)).join(' ');
  if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  const [users, setUsers] = useState<UserAccount[]>(INITIAL_USERS);
  const [activeRole, setActiveRole] = useState<UserRole>('Customer');
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [collectionPoints, setCollectionPoints] =
    useState<WasteCollectionPoint[]>(WASTE_COLLECTION_POINTS);
  const [exchanges, setExchanges] = useState<WasteExchangeSubmission[]>(INITIAL_EXCHANGES);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem('greenloop_pkp_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('greenloop_pkp_cart', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3200);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const currentUser = users.find((u) => u.role === activeRole) || users[0];

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx] = {
          ...copy[existingIdx],
          quantity: copy[existingIdx].quantity + 1,
        };
        return copy;
      }
      return [...prev, { product, quantity: 1 }];
    });
    setToastMessage(`"${product.product_name}" ditambahkan ke keranjang belanja.`);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const handleCreateOrder = (payload: {
    customer_name: string;
    customer_phone: string;
    shipping_address: string;
    shipping_method: string;
    payment_method: string;
    total_amount: number;
  }): Order => {
    const newOrder: Order = {
      order_id: `ORD-PKP-${Math.floor(2605 + Math.random() * 7000)}`,
      user_id: currentUser.user_id,
      customer_name: payload.customer_name,
      customer_phone: payload.customer_phone,
      shipping_address: payload.shipping_address,
      shipping_method: payload.shipping_method,
      payment_method: payload.payment_method,
      items: cart.map((c) => ({
        product_id: c.product.id,
        product_name: c.product.product_name,
        quantity: c.quantity,
        unit_price: c.product.price,
        weight_gram: c.product.weight_gram,
        point_id: c.product.point_id,
      })),
      total_amount: payload.total_amount,
      total_plastic_saved_gram: cart.reduce(
        (acc, c) => acc + c.product.weight_gram * c.quantity,
        0
      ),
      status:
        payload.payment_method === 'Bayar di Tempat (COD Pangkalpinang)'
          ? 'PENDING'
          : 'PAID',
      created_at: 'Baru saja',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setToastMessage(`Pesanan ${newOrder.order_id} berhasil dibuat.`);
    return newOrder;
  };

  const handleUpdateOrderStatus = (orderId: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.order_id === orderId ? { ...o, status: nextStatus } : o))
    );
    setToastMessage(`Status pesanan ${orderId} diperbarui menjadi ${nextStatus}.`);
  };

  const handleSubmitWasteExchange = (submission: {
    point_id: string;
    waste_rule_id: string;
    weight_kg: number;
    payout_method: 'Tunai di Titik Setor' | 'Saldo Akun GreenLoop';
  }) => {
    const rule =
      WASTE_PRICELIST.find((r) => r.id === submission.waste_rule_id) ||
      WASTE_PRICELIST[0];
    const payout = Math.round(submission.weight_kg * rule.price_per_kg);

    const record: WasteExchangeSubmission = {
      exchange_id: `TKR-PKP-${Math.floor(883 + Math.random() * 900)}`,
      user_id: currentUser.user_id,
      user_name: currentUser.name,
      point_id: submission.point_id,
      waste_rule_id: rule.id,
      waste_label: rule.name,
      weight_kg: submission.weight_kg,
      payout_idr: payout,
      payout_method: submission.payout_method,
      status: 'TERJADWAL',
      created_at: 'Baru saja',
    };

    setExchanges((prev) => [record, ...prev]);

    setCollectionPoints((prev) =>
      prev.map((pt) =>
        pt.point_id === submission.point_id
          ? {
              ...pt,
              current_load_kg: Math.min(
                pt.capacity_kg,
                Math.round((pt.current_load_kg + submission.weight_kg) * 10) / 10
              ),
            }
          : pt
      )
    );

    if (submission.payout_method === 'Saldo Akun GreenLoop') {
      setUsers((prev) =>
        prev.map((u) =>
          u.user_id === currentUser.user_id
            ? { ...u, balance_idr: u.balance_idr + payout }
            : u
        )
      );
    }

    setToastMessage(
      `Penyetoran ${submission.weight_kg} kg dicatat ke titik ${submission.point_id}.`
    );
  };

  const handleAdjustPointLoad = (pointId: string, deltaKg: number) => {
    setCollectionPoints((prev) =>
      prev.map((pt) =>
        pt.point_id === pointId
          ? {
              ...pt,
              current_load_kg: Math.max(
                0,
                Math.min(pt.capacity_kg, pt.current_load_kg + deltaKg)
              ),
            }
          : pt
      )
    );
  };

  const handleSwitchRole = (role: UserRole) => {
    setActiveRole(role);
    setToastMessage(`Peran aktif beralih ke ${role}.`);
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return (
          <Home
            setActiveTab={setActiveTab}
            addToCart={addToCart}
            setSelectedCategory={setSelectedCategory}
            collectionPoints={collectionPoints}
            partnerOutlets={PARTNER_OUTLETS}
          />
        );
      case 'catalog':
        return (
          <Catalog
            addToCart={addToCart}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            collectionPoints={collectionPoints}
            onNavigateToMap={() => {
              setActiveTab('map');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );
      case 'map':
        return (
          <MapAndWaste
            collectionPoints={collectionPoints}
            partnerOutlets={PARTNER_OUTLETS}
            currentUser={currentUser}
            exchanges={exchanges}
            onSubmitWasteExchange={handleSubmitWasteExchange}
          />
        );
      case 'about':
        return <About setActiveTab={setActiveTab} />;
      case 'cart':
        return (
          <Cart
            cart={cart}
            updateCartQuantity={updateCartQuantity}
            removeFromCart={removeFromCart}
            clearCart={clearCart}
            setActiveTab={setActiveTab}
            currentUser={currentUser}
            orders={orders}
            onCreateOrder={handleCreateOrder}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        );
      case 'contact':
        return <Contact />;
      case 'roles':
        return (
          <RoleAndDataView
            users={users}
            currentUser={currentUser}
            onSwitchRole={handleSwitchRole}
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            collectionPoints={collectionPoints}
            partnerOutlets={PARTNER_OUTLETS}
            exchanges={exchanges}
            onAdjustPointLoad={handleAdjustPointLoad}
          />
        );
      default:
        return (
          <Home
            setActiveTab={setActiveTab}
            addToCart={addToCart}
            setSelectedCategory={setSelectedCategory}
            collectionPoints={collectionPoints}
            partnerOutlets={PARTNER_OUTLETS}
          />
        );
    }
  };

  const appShell = (
    <div className="min-h-screen flex flex-col justify-between bg-white text-slate-900">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cart={cart}
        currentRole={activeRole}
      />

      <main className="flex-grow">{renderActiveView()}</main>

      <Footer setActiveTab={setActiveTab} />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 bg-emerald-950 border border-emerald-800 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 max-w-sm animate-fade-in"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
          <p className="text-xs leading-snug">{toastMessage}</p>
        </div>
      )}
    </div>
  );

  return MAPS_API_KEY ? (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['marker']}
      language="id"
      region="ID"
    >
      {appShell}
    </APIProvider>
  ) : (
    appShell
  );
}

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}
