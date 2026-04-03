// src/types/index.ts - Complete TypeScript Definitions
export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault?: boolean;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  position: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
  level: number;
  position: number;
  isActive: boolean;
}

export interface ProductVariant {
  id: string;
  name: string;
  options: VariantOption[];
  price: number;
  sku: string;
  inventory: number;
  image?: string;
}

export interface VariantOption {
  name: string;
  value: string;
}

export interface SeoData {
  title: string;
  description: string;
  keywords: string[];
  image?: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  variantId?: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  total: number;
  image?: string;
}

export interface StoreSettings {
  currency: string;
  timezone: string;
  taxEnabled: boolean;
  taxRate: number;
  shippingEnabled: boolean;
  shippingMethods: ShippingMethod[];
  paymentMethods: PaymentMethod[];
  emailNotifications: boolean;
  smsNotifications: boolean;
}

export interface ShippingMethod {
  id: string;
  name: string;
  price: number;
  estimatedDays: number;
  isActive: boolean;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'stripe' | 'paypal' | 'cod' | 'bank_transfer';
  isActive: boolean;
  config: Record<string, any>;
}

// Main interfaces
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'vendor' | 'customer';
  avatar?: string;
  phone?: string;
  address?: Address;
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  comparePrice?: number;
  sku: string;
  barcode?: string;
  trackInventory: boolean;
  inventory: number;
  images: ProductImage[];
  categories: Category[];
  tags: string[];
  variants?: ProductVariant[];
  seo?: SeoData;
  status: 'active' | 'draft' | 'archived';
  vendorId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  items: OrderItem[];
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingAddress: Address;
  billingAddress: Address;
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  notes?: string;
  trackingNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Store {
  id: string;
  name: string;
  slug: string;
  description: string;
  logo: string;
  banner: string;
  vendorId: string;
  settings: StoreSettings;
  products: Product[];
  status: 'active' | 'pending' | 'suspended';
  createdAt: Date;
  updatedAt: Date;
}

export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'processing' 
  | 'shipped' 
  | 'delivered' 
  | 'cancelled' 
  | 'refunded';

export type PaymentStatus = 
  | 'pending' 
  | 'paid' 
  | 'failed' 
  | 'refunded' 
  | 'partially_refunded';
