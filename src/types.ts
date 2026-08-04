export type CategoryType = 'all' | 'streaming' | 'work' | 'vpn' | 'gaming';

export interface ProductPlan {
  duration: string; // e.g. "1 Aylıq", "1 İllik", "Ömürlük"
  price: number; // e.g. 5.99
  originalPrice?: number; // e.g. 9.99
}

export interface Product {
  id: string;
  name: string;
  category: 'streaming' | 'work' | 'vpn' | 'gaming';
  categoryLabel: string;
  description: string;
  iconName: string; // Lucide icon or custom logo key
  brandColor: string; // e.g., "from-red-600 to-rose-700"
  badge?: string; // e.g. "Ən Çox Satılan", "Zəmanətli", "-40% Endirim"
  guaranteeText: string; // e.g. "100% Zəmanət", "Dərhal Çatdırılma"
  deliveryTime: string; // e.g. "5-15 Dəqiqə"
  plans: ProductPlan[];
  popularPlanIndex?: number;
  features: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  avatarText: string;
  productName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface OrderDetails {
  product: Product;
  selectedPlan: ProductPlan;
  contactMethod: 'whatsapp' | 'telegram';
  customerName?: string;
  customerNote?: string;
}

export interface UserOrder {
  id: string;
  productName: string;
  duration: string;
  price: number;
  contactMethod: 'whatsapp' | 'telegram';
  date: string;
  status: 'Çatdırıldı' | 'İşlənir' | 'Tamamlandı';
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  orders: UserOrder[];
  isGuest?: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  actionProduct?: string; // Product ID if recommending an action
}

