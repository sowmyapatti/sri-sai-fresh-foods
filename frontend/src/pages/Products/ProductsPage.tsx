import { useEffect, useMemo, useState } from 'react';
import { Container } from '../../components/common/Container';
import { SectionHeading } from '../../components/common/SectionHeading';
import { SearchBar } from '../../components/common/SearchBar';
import { ProductCard } from '../../components/products/ProductCard';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';
import { adminStorage } from '../../utils/adminStorage';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppRedux';
import { setSearchQuery, setSelectedCategory } from '../../features/products/productsSlice';
import type { ProductCategory } from '../../types/product';

const CATEGORIES: Array<ProductCategory | 'All'> = [
  'All',
  'Fresh Batters',
  'Ready-made Foods',
  'Amaravathi Pickles',
  'Karam Podi',
];

type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface ProductsPageProps {
  initialCategory?: ProductCategory;
}

export function ProductsPage({ initialCategory }: ProductsPageProps) {
  const dispatch = useAppDispatch();
  const { selectedCategory, searchQuery } = useAppSelector((state) => state.products);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    if (initialCategory) {
      dispatch(setSelectedCategory(initialCategory));
    }
  }, [initialCategory, dispatch]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const allProducts = adminStorage.getProducts().filter((p) => p.published !== false);

    const list = allProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      const matchesStock =
        !inStockOnly || product.variants.some((v) => v.inStock);

      return matchesCategory && matchesSearch && matchesStock;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort(
        (a, b) => (a.variants[0]?.price ?? 0) - (b.variants[0]?.price ?? 0)
      );
    }
    if (sortBy === 'price-desc') {
      return [...list].sort(
        (a, b) => (b.variants[0]?.price ?? 0) - (a.variants[0]?.price ?? 0)
      );
    }
    return [...list].sort(
      (a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured))
    );
  }, [selectedCategory, searchQuery, sortBy, inStockOnly]);

  const handleReset = () => {
    dispatch(setSelectedCategory('All'));
    dispatch(setSearchQuery(''));
    setSortBy('featured');
    setInStockOnly(false);
  };

  return (
    <Container className="py-12 sm:py-16">
      <SectionHeading
        eyebrow="Sri Sai Fresh Foods"
        title={selectedCategory === 'All' ? 'All Homemade Products' : selectedCategory}
        subtitle="Freshly prepared batters, ready-made foods, Amaravathi pickles, and karam podi for Hyderabad shop pickup."
      />

      {/* Search & Filter Controls */}
      <div className="mt-10 space-y-5 rounded-2xl bg-white p-5 border border-brown/10 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6">
            <SearchBar
              value={searchQuery}
              onChange={(val) => dispatch(setSearchQuery(val))}
            />
          </div>

          <div className="lg:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products by"
              className="w-full rounded-xl border border-brown/20 bg-white px-4 py-3 text-sm text-brown focus:border-orange focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          <div className="lg:col-span-3 flex items-center lg:justify-end">
            <label className="inline-flex items-center gap-2.5 text-sm font-medium text-brown cursor-pointer select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="h-4 w-4 rounded border-brown/30 accent-orange"
              />
              In Stock Only
            </label>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-brown/10">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => dispatch(setSelectedCategory(category))}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${selectedCategory === category
                ? 'bg-orange text-white shadow-xs'
                : 'bg-cream text-brown hover:bg-cream-light'
                }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid or Empty State */}
      <div className="mt-10">
        {filteredProducts.length === 0 ? (
          <EmptyState
            title="No products found"
            description="Try adjusting your search or category filters to explore our fresh homemade range."
            action={
              <Button variant="primary" onClick={handleReset}>
                Reset Filters
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </Container>
  );
}
