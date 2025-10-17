export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description?: string;
  badge?: string;
  rating?: number;
  reviews?: number;
  inStock?: boolean;
  images?: string[];
  features?: string[];
  dimensions?: {
    width: string;
    height: string;
    depth: string;
  };
  materials?: string[];
}

export interface Category {
  id: string;
  name: string;
  image: string;
  slug: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}
