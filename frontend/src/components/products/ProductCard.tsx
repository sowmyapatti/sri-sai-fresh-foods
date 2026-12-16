import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Product } from '../../types/product';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ''
  );

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-brown/10 bg-white shadow-sm hover:shadow-md transition-shadow"
    >
      <Link to={`/products/${product.slug}`} className="relative aspect-4/3 overflow-hidden bg-cream">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <Badge variant="fresh">{product.category}</Badge>
          {product.isBestSeller && <Badge variant="orange">Best Seller</Badge>}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link to={`/products/${product.slug}`}>
          <h3 className="font-display text-lg font-bold text-brown group-hover:text-orange transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1.5 text-sm text-brown-light line-clamp-2">
          {product.description}
        </p>

        {product.variants.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {product.variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                onClick={() => setSelectedVariantId(variant.id)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${variant.id === activeVariant?.id
                  ? 'border-orange bg-orange/10 text-orange-dark'
                  : 'border-brown/15 text-brown-light hover:border-brown/30'
                  }`}
              >
                {variant.label}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-brown/10">
          <div>
            <span className="text-lg font-bold text-brown">
              ₹{activeVariant?.price ?? 0}
            </span>
          </div>
          <Link to={`/products/${product.slug}`}>
            <Button size="sm" variant="outline">
              Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
