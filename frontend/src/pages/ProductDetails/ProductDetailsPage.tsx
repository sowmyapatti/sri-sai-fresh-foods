import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, MapPin } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { ProductCard } from '../../components/products/ProductCard';
import { adminStorage } from '../../utils/adminStorage';
import { useSyncedData } from '../../hooks/useSyncedData';
import { getWhatsAppEnquiryUrl } from '../../data/storeConfig';

export function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();

  const allProducts = useSyncedData(adminStorage.getProducts);
  const product = allProducts.find((p) => p.slug === slug);

  const [selectedVariantId, setSelectedVariantId] = useState(
    product?.variants[0]?.id ?? ''
  );
  const [activeImage, setActiveImage] = useState(product?.image ?? '');

  if (!product) {
    return (
      <Container className="py-16">
        <EmptyState
          title="Product not found"
          description="The product you are looking for may have moved or is unavailable."
          action={
            <Link to="/products">
              <Button variant="primary">Browse All Products</Button>
            </Link>
          }
        />
      </Container>
    );
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const displayImage = activeImage || gallery[0];
  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const relatedProducts = allProducts.filter(
    (p) => p.category === product.category && p.id !== product.id && p.published !== false
  ).slice(0, 4);

  const whatsappEnquiryUrl = getWhatsAppEnquiryUrl(
    `Hello Sri Sai Fresh Foods! I have an enquiry about ${product.name} (${activeVariant?.label ?? ''}).`
  );

  return (
    <Container className="py-12 sm:py-16">
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brown-light hover:text-orange mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="overflow-hidden rounded-3xl border border-brown/10 bg-white aspect-4/3 shadow-sm">
            <img
              src={displayImage}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          {gallery.length > 1 && (
            <div className="flex gap-3">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`overflow-hidden rounded-xl border-2 w-20 h-20 cursor-pointer ${displayImage === img ? 'border-orange' : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex flex-wrap gap-2 mb-3">
            <Badge variant="fresh">{product.category}</Badge>
            {product.isBestSeller && <Badge variant="orange">Best Seller</Badge>}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-brown">
            {product.name}
          </h1>

          <p className="mt-4 text-base text-brown-light leading-relaxed">
            {product.description}
          </p>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-brown">
              ₹{activeVariant?.price ?? 0}
            </span>
            <span className={`text-sm font-semibold ${activeVariant?.inStock ? 'text-green' : 'text-red-600'}`}>
              {activeVariant?.inStock ? 'In Stock (Hyderabad Pickup)' : 'Out of Stock'}
            </span>
          </div>

          {/* Package Size Selection */}
          <div className="mt-8">
            <p className="text-sm font-semibold text-brown mb-2.5">Select Package Size</p>
            <div className="flex flex-wrap gap-2.5">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${variant.id === activeVariant?.id
                    ? 'border-orange bg-orange/10 text-orange-dark'
                    : 'border-brown/20 bg-white text-brown hover:border-brown/40'
                    }`}
                >
                  {variant.label} — ₹{variant.price}
                </button>
              ))}
            </div>
          </div>

          {/* Showcase Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={whatsappEnquiryUrl} target="_blank" rel="noreferrer">
              <Button size="lg" variant="secondary">
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </Button>
            </a>

            <Link to="/contact">
              <Button size="lg" variant="primary">
                <MapPin className="h-4 w-4" />
                Visit Our Shop
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-20 pt-12 border-t border-brown/10">
          <h2 className="font-display text-2xl font-bold text-brown mb-8">
            More from {product.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      )}
    </Container>
  );
}
