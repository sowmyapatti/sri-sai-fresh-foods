export type ProductCategory =
  | 'Fresh Batters'
  | 'Ready-made Foods'
  | 'Amaravathi Pickles'
  | 'Karam Podi';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  description: string;
  image: string;
  gallery?: string[];
  variants: ProductVariant[];
  isFeatured?: boolean;
  isBestSeller?: boolean;
}

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  price: number;
  quantity: number;
  image: string;
}
