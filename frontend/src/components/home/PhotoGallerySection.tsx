import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { Badge } from '../common/Badge';
import { type GalleryCategory } from '../../data/mockGallery';
import { adminStorage } from '../../utils/adminStorage';
import { useSyncedData } from '../../hooks/useSyncedData';

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Fresh Batters',
  'Ready-made Foods',
  'Amaravathi Pickles',
  'Karam Podi',
  'Shop & Preparation',
];

export function PhotoGallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems = useSyncedData(adminStorage.getGallery);
  const filteredItems =
    selectedCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  return (
    <section className="py-16 sm:py-20 bg-cream-light">
      <Container>
        <SectionHeading
          eyebrow="Inside Our Kitchen & Store"
          title="Freshness in Every Frame"
          subtitle="Explore our daily batter grinding, traditional pickle making, and hygienic Hyderabad pickup counter."
        />

        {/* Category Filters */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                selectedCategory === category
                  ? 'bg-orange text-white shadow-xs'
                  : 'bg-white text-brown hover:bg-cream'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Responsive Image Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative overflow-hidden rounded-2xl bg-white border border-brown/10 shadow-sm cursor-pointer aspect-4/3"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brown/75 via-brown/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <div className="absolute top-3 right-3 rounded-full bg-white/90 p-2 text-brown opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="h-4 w-4" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <Badge variant="orange" className="mb-1.5 bg-orange text-white border-none">
                  {item.category}
                </Badge>
                <p className="font-display text-base font-bold">{item.title}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-brown/90 p-4 backdrop-blur-xs"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[75vh] w-full object-cover"
              />
              <div className="p-4 sm:p-5 flex items-center justify-between gap-4 bg-white">
                <div>
                  <p className="font-display text-lg font-bold text-brown">
                    {activeItem.title}
                  </p>
                  <p className="text-xs text-brown-light">{activeItem.category}</p>
                </div>
                <span className="text-xs font-semibold text-brown-light">
                  {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
