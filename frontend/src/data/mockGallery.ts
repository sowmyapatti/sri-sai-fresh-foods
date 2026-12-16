export type GalleryCategory =
  | 'All'
  | 'Fresh Batters'
  | 'Ready-made Foods'
  | 'Amaravathi Pickles'
  | 'Karam Podi'
  | 'Shop & Preparation';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Freshly Stone-Ground Dosa Batter',
    category: 'Fresh Batters',
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'gal-2',
    title: 'Soft & Fluffy Idly Batter',
    category: 'Fresh Batters',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'gal-3',
    title: 'Nutritious Ragi Dosa Batter',
    category: 'Fresh Batters',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'gal-4',
    title: 'Crispy Medu Vada Batter',
    category: 'Fresh Batters',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'gal-5',
    title: 'Handmade Chapathis & Flaky Parotas',
    category: 'Ready-made Foods',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'gal-6',
    title: 'Traditional Amaravathi Pickles',
    category: 'Amaravathi Pickles',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'gal-7',
    title: 'Aromatic Homemade Karam Podi',
    category: 'Karam Podi',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'gal-8',
    title: 'Hygienic Daily Food Preparation',
    category: 'Shop & Preparation',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'gal-9',
    title: 'Sri Sai Fresh Foods Pickup Counter',
    category: 'Shop & Preparation',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
  },
];
