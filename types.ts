export type PlasticType = 'HDPE' | 'PP';

export type ProductCategory =
  | 'Suvenir Premium'
  | 'Kalung'
  | 'Gelang'
  | 'Gantungan Kunci'
  | 'Hiasan Tas'
  | 'Dekorasi Rumah'
  | 'Wadah Ramah Lingkungan'
  | 'Aksesoris Meja';

export type UserRole = 'Customer' | 'Admin' | 'Partner';

export type OrderStatus = 'PENDING' | 'PAID' | 'SHIPPED' | 'COMPLETED' | 'CANCELLED';

export interface UserAccount {
  user_id: string;
  name: string;
  role: UserRole;
  email: string;
  phone: string;
  district: string;
  balance_idr: number;
  assigned_point_id?: string;
  assigned_outlet_id?: string;
}

export interface WasteCollectionPoint {
  point_id: string;
  name: string;
  district: string;
  address: string;
  waste_type: string;
  accepted_plastics: PlasticType[];
  capacity_kg: number;
  current_load_kg: number;
  operating_hours: string;
  manager_user_id: string;
  contact: string;
  lat: number;
  lng: number;
  mapX: number;
  mapY: number;
}

export interface PartnerOutlet {
  outlet_id: string;
  name: string;
  owner_name: string;
  contact_phone: string;
  district: string;
  address: string;
  operating_hours: string;
  specialty: string;
  partner_user_id: string;
  lat: number;
  lng: number;
  mapX: number;
  mapY: number;
}

export interface WastePriceRule {
  id: string;
  name: string;
  shortName: string;
  plasticCode: string;
  price_per_kg: number;
  requirement: string;
}

export interface WasteExchangeSubmission {
  exchange_id: string;
  user_id: string;
  user_name: string;
  point_id: string;
  waste_rule_id: string;
  waste_label: string;
  weight_kg: number;
  payout_idr: number;
  payout_method: 'Tunai di Titik Setor' | 'Saldo Akun GreenLoop';
  status: 'TERJADWAL' | 'DITERIMA' | 'SELESAI';
  created_at: string;
}

export interface Product {
  id: string;
  product_name: string;
  category: ProductCategory;
  price: number;
  stock: number;
  weight_gram: number;
  plasticType: PlasticType;
  point_id: string;
  description: string;
  aestheticDescription: string;
  image: string;
  isBestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  weight_gram: number;
  point_id: string;
}

export interface Order {
  order_id: string;
  user_id: string;
  customer_name: string;
  customer_phone: string;
  shipping_address: string;
  shipping_method: string;
  payment_method: string;
  items: OrderItem[];
  total_amount: number;
  total_plastic_saved_gram: number;
  status: OrderStatus;
  created_at: string;
}

export interface PartnershipApplication {
  id: string;
  applicant_name: string;
  organization: string;
  email: string;
  phone: string;
  district: string;
  address: string;
  partnership_type: 'partner_outlet' | 'collection_point' | 'corporate_souvenir';
  estimated_capacity_or_notes: string;
  created_at: string;
}
