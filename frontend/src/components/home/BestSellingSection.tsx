import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { ProductCard } from '../products/ProductCard';
import { Button } from '../common/Button';
import { adminStorage } from '../../utils/adminStorage';
import { useSyncedData } from '../../hooks/useSyncedData';

export function BestSellingSection() {
  const allProducts = useSyncedData(adminStorage.getProducts);
  const bestSellers = allProducts
    .filter((p) => p.isFeatured && p.published !== false)
    .slice(0, 4);

  return (
    <section className="py-16 sm:py-20 bg-cream">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Customer Favourites"
            title="Best Selling Products"
            subtitle="Most-loved batters, pickles, and podis picked up daily by Hyderabad families."
            align="left"
          />
          <Link to="/products">
            <Button variant="outline" size="md">
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
