import { useState } from 'react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { ProductCard } from '../products/ProductCard';
import { adminStorage } from '../../utils/adminStorage';
import { useSyncedData } from '../../hooks/useSyncedData';
import type { ProductCategory } from '../../types/product';

const TABS: Array<ProductCategory | 'All'> = [
  'All',
  'Fresh Batters',
  'Ready-made Foods',
  'Amaravathi Pickles',
  'Karam Podi',
];

export function FreshCollectionSection() {
  const [activeTab, setActiveTab] = useState<ProductCategory | 'All'>('All');

  const syncedProducts = useSyncedData(adminStorage.getProducts);
  const allProducts = syncedProducts.filter((p) => p.published !== false);
  const filtered =
    activeTab === 'All'
      ? allProducts.slice(0, 8)
      : allProducts.filter((p) => p.category === activeTab);

  return (
    <section className="py-16 sm:py-20 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Explore The Menu"
          title="Our Fresh Food Collection"
          subtitle="Select a category to browse our freshly prepared homemade range."
        />

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === tab
                  ? 'bg-orange text-white shadow-sm'
                  : 'bg-cream text-brown hover:bg-cream-light'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
