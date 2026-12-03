import { useState, type FormEvent } from 'react';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ClipboardList,
} from 'lucide-react';
import { CartItem, Order, OrderStatus, UserAccount } from '../types';

interface CartProps {
  cart: CartItem[];
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  setActiveTab: (tab: string) => void;
  currentUser: UserAccount;
  orders: Order[];
  onCreateOrder: (payload: {
    customer_name: string;
    customer_phone: string;
    shipping_address: string;
    shipping_method: string;
    payment_method: string;
    total_amount: number;
  }) => Order;
  onUpdateOrderStatus: (orderId: string, nextStatus: OrderStatus) => void;
}

const ORDER_STATUS_META: Record<
  OrderStatus,
  { label: string; description: string; badgeClass: string }
> = {
  PENDING: {
    label: 'PENDING · Menunggu Pembayaran',
    description: 'Pesanan dibuat, menunggu konfirmasi pembayaran.',
    badgeClass: 'text-amber-800 bg-amber-50 border-amber-200',
  },
  PAID: {
    label: 'PAID · Sudah Dibayar',
    description: 'Pembayaran diterima, siap dikemas oleh mitra.',
    badgeClass: 'text-sky-800 bg-sky-50 border-sky-200',
  },
  SHIPPED: {
    label: 'SHIPPED · Dalam Pengiriman',
    description: 'Paket sedang dikirim menuju alamat di Pangkalpinang.',
    badgeClass: 'text-indigo-800 bg-indigo-50 border-indigo-200',
  },
  COMPLETED: {
    label: 'COMPLETED · Selesai',
    description: 'Pesanan telah diterima dengan baik oleh pelanggan.',
    badgeClass: 'text-emerald-800 bg-emerald-50 border-emerald-200',
  },
  CANCELLED: {
    label: 'CANCELLED · Dibatalkan',
    description: 'Pesanan dibatalkan.',
    badgeClass: 'text-rose-800 bg-rose-50 border-rose-200',
  },
};

export default function Cart({
  cart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
  setActiveTab,
  currentUser,
  orders,
  onCreateOrder,
  onUpdateOrderStatus,
}: CartProps) {
  const [viewMode, setViewMode] = useState<'cart' | 'orders'>('cart');
  const [customerName, setCustomerName] = useState(currentUser.name);
  const [customerPhone, setCustomerPhone] = useState(currentUser.phone);
  const [shippingAddress, setShippingAddress] = useState(
    'Jl. Mentok No. 24, Kel. Keramat, Kec. Rangkui, Kota Pangkalpinang 33131'
  );
  const [shippingOption, setShippingOption] = useState<'local_sameday' | 'local_reguler' | 'pickup'>(
    'local_reguler'
  );
  const [paymentMethod, setPaymentMethod] = useState<string>('QRIS GreenLoop');
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalPlasticSaved = cart.reduce(
    (acc, item) => acc + item.product.weight_gram * item.quantity,
    0
  );

  const shippingFeeMap = {
    local_sameday: { label: 'Kurir Lokal Pangkalpinang (Same Day)', fee: 12000 },
    local_reguler: { label: 'Kurir Lokal Pangkalpinang (Reguler)', fee: 8000 },
    pickup: { label: 'Ambil Langsung di Galeri Taman Sari', fee: 0 },
  };

  const shippingCost = cart.length > 0 ? shippingFeeMap[shippingOption].fee : 0;
  const totalAmount = subtotal + shippingCost;

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!customerName.trim() || !customerPhone.trim() || !shippingAddress.trim()) {
      setFormError('Harap lengkapi nama penerima, nomor kontak, dan alamat pengiriman.');
      return;
    }
    setFormError(null);

    const newOrder = onCreateOrder({
      customer_name: customerName.trim(),
      customer_phone: customerPhone.trim(),
      shipping_address: shippingAddress.trim(),
      shipping_method: shippingFeeMap[shippingOption].label,
      payment_method: paymentMethod,
      total_amount: totalAmount,
    });

    setCreatedOrder(newOrder);
    clearCart();
  };

  const visibleOrders =
    currentUser.role === 'Customer'
      ? orders.filter((o) => o.user_id === currentUser.user_id || o.customer_name === currentUser.name)
      : orders;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-fade-in">
      {/* Header & View Switcher */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1.5">
          <p className="text-xs font-mono font-semibold text-emerald-800 tracking-wide">
            Keranjang Belanja, Pembayaran & Manajemen Pesanan
          </p>
          <h1 className="font-display font-extrabold text-3xl text-slate-900 tracking-tight">
            {viewMode === 'cart' ? 'Tinjau Keranjang & Checkout' : 'Daftar & Status Pesanan (Orders)'}
          </h1>
          <p className="text-sm text-slate-600">
            Peran aktif saat ini: <strong>{currentUser.name}</strong> ({currentUser.role})
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setViewMode('cart')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              viewMode === 'cart'
                ? 'bg-white text-emerald-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Keranjang ({cart.reduce((sum, i) => sum + i.quantity, 0)})
          </button>
          <button
            type="button"
            onClick={() => setViewMode('orders')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              viewMode === 'orders'
                ? 'bg-white text-emerald-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Status Pesanan ({visibleOrders.length})
          </button>
        </div>
      </div>

      {viewMode === 'cart' ? (
        <>
          {createdOrder && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h2 className="font-display font-bold text-lg text-slate-900">
                      Pesanan Berhasil Dibuat ({createdOrder.order_id})
                    </h2>
                    <p className="text-sm text-slate-700">
                      Status awal: <span className="font-mono font-bold">{createdOrder.status}</span> · Total pembayaran:{' '}
                      <span className="font-mono font-bold tabular-nums">
                        Rp {createdOrder.total_amount.toLocaleString('id-ID')}
                      </span>
                    </p>
                    <p className="text-xs text-slate-600">
                      Alamat tujuan: {createdOrder.shipping_address}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setViewMode('orders')}
                  className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Kelola Status Pesanan
                </button>
              </div>
            </div>
          )}

          {cart.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl py-16 px-4 text-center space-y-4">
              <ShoppingBag className="h-10 w-10 text-slate-400 mx-auto" />
              <h2 className="font-display font-bold text-lg text-slate-900">
                Keranjang Belanja Masih Kosong
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Tambahkan suvenir atau kriya daur ulang dari katalog produk kami untuk mulai berbelanja.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  id="cart-go-to-catalog"
                  onClick={() => setActiveTab('catalog')}
                  className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-lg transition-colors"
                >
                  Jelajahi Katalog Produk
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('orders')}
                  className="px-5 py-2.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
                >
                  Lihat Riwayat & Status Pesanan
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Items & Shipping Form */}
              <div className="lg:col-span-8 space-y-6">
                {/* Item Review List */}
                <div className="border border-slate-200 rounded-2xl bg-white divide-y divide-slate-200">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.product_name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-slate-500">
                            {item.product.category} · {item.product.plasticType} · {item.product.point_id}
                          </p>
                          <h3 className="font-display font-bold text-sm text-slate-900">
                            {item.product.product_name}
                          </h3>
                          <p className="font-mono text-xs text-emerald-800 tabular-nums">
                            Rp {item.product.price.toLocaleString('id-ID')} / unit ·{' '}
                            {item.product.weight_gram}g plastik
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <div className="inline-flex items-center border border-slate-200 rounded-lg bg-slate-50">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.product.id, item.quantity - 1)
                            }
                            className="p-2 text-slate-600 hover:text-slate-900"
                            aria-label="Kurangi jumlah"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-3 font-mono text-xs font-bold text-slate-900 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.product.id, item.quantity + 1)
                            }
                            className="p-2 text-slate-600 hover:text-slate-900"
                            aria-label="Tambah jumlah"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="font-mono font-bold text-sm text-slate-900 tabular-nums min-w-[100px] text-right">
                          Rp {(item.product.price * item.quantity).toLocaleString('id-ID')}
                        </p>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
                          aria-label="Hapus produk"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Shipping Address & Payment Form */}
                <form
                  id="checkout-form"
                  onSubmit={handleCheckout}
                  className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
                >
                  <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
                    <MapPin className="h-4 w-4 text-emerald-800" />
                    <h2 className="font-display font-bold text-base text-slate-900">
                      Alamat Pengiriman & Metode Pembayaran
                    </h2>
                  </div>

                  {formError && (
                    <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                      {formError}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="checkout-name" className="text-xs font-semibold text-slate-700 block">
                        Nama Penerima *
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="checkout-phone" className="text-xs font-semibold text-slate-700 block">
                        Nomor Telepon / WhatsApp *
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="shipping-address-input" className="text-xs font-semibold text-slate-700 block">
                      Alamat Lengkap Pengiriman (shipping_address) *
                    </label>
                    <textarea
                      id="shipping-address-input"
                      rows={3}
                      required
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="Nama jalan, nomor rumah, kelurahan, kecamatan di Kota Pangkalpinang..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="shipping-method-select" className="text-xs font-semibold text-slate-700 block">
                        Opsi Pengiriman
                      </label>
                      <select
                        id="shipping-method-select"
                        value={shippingOption}
                        onChange={(e) =>
                          setShippingOption(
                            e.target.value as 'local_sameday' | 'local_reguler' | 'pickup'
                          )
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                      >
                        <option value="local_reguler">
                          Kurir Lokal Pangkalpinang Reguler — Rp 8.000
                        </option>
                        <option value="local_sameday">
                          Kurir Lokal Pangkalpinang Same Day — Rp 12.000
                        </option>
                        <option value="pickup">
                          Ambil di Galeri Taman Sari — Gratis
                        </option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="payment-method-select" className="text-xs font-semibold text-slate-700 block">
                        Metode Pembayaran
                      </label>
                      <select
                        id="payment-method-select"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                      >
                        <option value="QRIS GreenLoop">QRIS GreenLoop</option>
                        <option value="Transfer Bank Sumsel Babel">Transfer Bank Sumsel Babel</option>
                        <option value="Saldo Akun GreenLoop">Saldo Akun GreenLoop</option>
                        <option value="Bayar di Tempat (COD Pangkalpinang)">
                          Bayar di Tempat (COD Pangkalpinang)
                        </option>
                      </select>
                    </div>
                  </div>
                </form>
              </div>

              {/* Right Column: Automatic Total Summary & Checkout Button */}
              <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-5">
                <h2 className="font-display font-bold text-base text-slate-900 pb-3 border-b border-slate-200">
                  Ringkasan Pembayaran
                </h2>

                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal Produk</span>
                    <span className="font-mono text-slate-900 tabular-nums">
                      Rp {subtotal.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Biaya Pengiriman</span>
                    <span className="font-mono text-slate-900 tabular-nums">
                      Rp {shippingCost.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Limbah Plastik Terselamatkan</span>
                    <span className="font-mono font-semibold text-emerald-800 tabular-nums">
                      {totalPlasticSaved} gram
                    </span>
                  </div>
                  <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                    <span className="font-semibold text-slate-900">Total Pembayaran</span>
                    <span className="font-mono font-bold text-xl text-emerald-900 tabular-nums">
                      Rp {totalAmount.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  form="checkout-form"
                  id="btn-checkout-submit"
                  className="w-full py-3 px-5 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <span>Checkout Sekarang</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full py-2 text-xs text-slate-500 hover:text-rose-600 transition-colors"
                >
                  Kosongkan Keranjang
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        /* Order Status Management View */
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <ClipboardList className="h-4 w-4 text-emerald-800" />
              <span>
                Kelola status pesanan secara langsung:{' '}
                <strong className="font-mono text-slate-800">
                  PENDING → PAID → SHIPPED → COMPLETED / CANCELLED
                </strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('roles')}
              className="text-emerald-800 font-semibold hover:underline"
            >
              Ganti Peran Pengguna di Menu Peran & Data
            </button>
          </div>

          <div className="space-y-4">
            {visibleOrders.map((order) => {
              const meta = ORDER_STATUS_META[order.status];
              return (
                <div
                  key={order.order_id}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-slate-100">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-bold text-slate-900 tabular-nums">
                          {order.order_id}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-600">{order.created_at}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-slate-800">{order.customer_name}</span>
                      </div>
                      <p className="text-xs text-slate-600">
                        Alamat: {order.shipping_address}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-md border font-mono text-xs font-semibold ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>

                      <select
                        aria-label={`Ubah status pesanan ${order.order_id}`}
                        value={order.status}
                        onChange={(e) =>
                          onUpdateOrderStatus(order.order_id, e.target.value as OrderStatus)
                        }
                        className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="PAID">PAID</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="COMPLETED">COMPLETED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center text-xs">
                    <div className="md:col-span-8 space-y-1">
                      {order.items.map((it, idx) => (
                        <p key={idx} className="text-slate-700">
                          <span className="font-mono font-semibold tabular-nums">{it.quantity}×</span>{' '}
                          {it.product_name}{' '}
                          <span className="text-slate-400 font-mono">({it.point_id})</span>
                        </p>
                      ))}
                    </div>
                    <div className="md:col-span-4 md:text-right space-y-0.5">
                      <p className="text-slate-500">
                        {order.shipping_method} · {order.payment_method}
                      </p>
                      <p className="font-mono font-bold text-base text-slate-900 tabular-nums">
                        Total: Rp {order.total_amount.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
