import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { ProductCategory } from '../../types/product';

interface CategoryCardProps {
  title: ProductCategory;
  description: string;
  image: string;
  itemCount?: number;
  onClick?: () => void;
}

export function CategoryCard({
  title,
  description,
  image,
  itemCount,
  onClick,
}: CategoryCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl bg-white border border-brown/10 shadow-sm hover:shadow-lg transition-shadow cursor-pointer"
    >
      <div className="aspect-4/3 overflow-hidden bg-cream">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-xl font-bold text-brown group-hover:text-orange transition-colors">
            {title}
          </h3>
          {typeof itemCount === 'number' && (
            <span className="rounded-full bg-cream px-2.5 py-0.5 text-xs font-semibold text-brown-light">
              {itemCount} items
            </span>
          )}
        </div>
        <p className="mt-2 text-sm text-brown-light line-clamp-2">{description}</p>
        <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange">
          <span>Explore</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </motion.div>
  );
}
