import { MOCK_PRODUCTS, CATEGORIES, type CategoryInfo } from '../data/mockProducts';
import { GALLERY_ITEMS, type GalleryItem } from '../data/mockGallery';
import { STORE_CONFIG } from '../data/storeConfig';
import type { Product } from '../types/product';
import type { Testimonial } from '../components/home/TestimonialsSection';

export interface AdminProduct extends Product {
  ingredients?: string;
  storageInfo?: string;
  published: boolean;
}

export interface BrandContentState {
  heroHeadline: string;
  heroSubtitle: string;
  heroImage: string;
  aboutStory: string;
  aboutMission: string;
  phoneDisplay: string;
  whatsappNumber: string;
  whatsappMessage: string;
  addressLine1: string;
  addressLine2: string;
  googleMapsUrl: string;
  weekdayHours: string;
  sundayHours: string;
  instagram: string;
  facebook: string;
  youtube: string;
  adminName: string;
  adminEmail: string;
}

const KEYS = {
  PRODUCTS: 'ssff_admin_products',
  CATEGORIES: 'ssff_admin_categories',
  GALLERY: 'ssff_admin_gallery',
  TESTIMONIALS: 'ssff_admin_testimonials',
  CONTENT: 'ssff_admin_content',
};

const DEFAULT_PRODUCTS: AdminProduct[] = MOCK_PRODUCTS.map((p) => ({
  ...p,
  ingredients: 'Natural rice, urad dal, spices, and cold-pressed oil (varies by item).',
  storageInfo: 'Refrigerate batters immediately. Store pickles & podis in a cool, dry place.',
  published: true,
}));

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Lakshmi Narayana',
    location: 'Madhapur, Hyderabad',
    rating: 5,
    quote: 'The dosa batter is consistently fresh and gives crispy golden dosas every single time. Pickup is super quick!',
  },
  {
    id: 'rev-2',
    name: 'Swathi Reddy',
    location: 'Kukatpally, Hyderabad',
    rating: 5,
    quote: 'Amaravathi Mango Pickle tastes just like my grandmother’s homemade avakaya. Idly Karam Podi is a must-try.',
  },
  {
    id: 'rev-3',
    location: 'Gachibowli, Hyderabad',
    quote: 'Ordering on WhatsApp and picking up on my way home from office saves so much time. Very hygienic and polite staff.',
  },
];

const DEFAULT_CONTENT: BrandContentState = {
  heroHeadline: 'Freshness You Can Taste, Quality You Can Trust!',
  heroSubtitle:
    'Discover fresh batters, traditional Andhra pickles and homemade flavours from Sri Sai Fresh Foods.',
  heroImage:
    'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=1200&q=85',
  aboutStory:
    'Sri Sai Fresh Foods started in Hyderabad with a simple promise: to bring authentic, preservative-free homemade batters, chapathis, Amaravathi pickles, and karam podi to local families.',
  aboutMission:
    'Every batch is stone-ground or hand-packed fresh daily in our hygienic kitchen for direct shop pickup.',
  phoneDisplay: STORE_CONFIG.phoneDisplay,
  whatsappNumber: STORE_CONFIG.whatsappNumber,
  whatsappMessage: STORE_CONFIG.whatsappMessage,
  addressLine1: STORE_CONFIG.addressLine1,
  addressLine2: STORE_CONFIG.addressLine2,
  googleMapsUrl: STORE_CONFIG.googleMapsUrl,
  weekdayHours: '6:00 AM – 11:00 PM',
  sundayHours: '6:00 AM – 11:00 PM',
  instagram: STORE_CONFIG.socialLinks.instagram,
  facebook: STORE_CONFIG.socialLinks.facebook,
  youtube: STORE_CONFIG.socialLinks.youtube,
  adminName: 'Sri Sai Store Admin',
  adminEmail: 'admin@srisaifreshfoods.com',
};

function loadItem<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export const adminStorage = {
  getProducts: () => loadItem<AdminProduct[]>(KEYS.PRODUCTS, DEFAULT_PRODUCTS),
  saveProducts: (data: AdminProduct[]) => saveItem(KEYS.PRODUCTS, data),

  getCategories: () => loadItem<CategoryInfo[]>(KEYS.CATEGORIES, CATEGORIES),
  saveCategories: (data: CategoryInfo[]) => saveItem(KEYS.CATEGORIES, data),

  getGallery: () => loadItem<GalleryItem[]>(KEYS.GALLERY, GALLERY_ITEMS),
  saveGallery: (data: GalleryItem[]) => saveItem(KEYS.GALLERY, data),

  getTestimonials: () => loadItem<Testimonial[]>(KEYS.TESTIMONIALS, DEFAULT_TESTIMONIALS),
  saveTestimonials: (data: Testimonial[]) => saveItem(KEYS.TESTIMONIALS, data),

  getContent: () => loadItem<BrandContentState>(KEYS.CONTENT, DEFAULT_CONTENT),
  saveContent: (data: BrandContentState) => saveItem(KEYS.CONTENT, data),
};
