import { Package, Layers, Image as ImageIcon, MessageSquareQuote } from 'lucide-react';
import { adminStorage } from '../../utils/adminStorage';

export function AdminOverview() {
  const products = adminStorage.getProducts();
  const categories = adminStorage.getCategories();
  const gallery = adminStorage.getGallery();
  const testimonials = adminStorage.getTestimonials();

  const publishedCount = products.filter((p) => p.published).length;

  const stats = [
    { label: 'Total Products', value: products.length, sub: `${publishedCount} published`, icon: Package },
    { label: 'Categories', value: categories.length, sub: '4 core specialties', icon: Layers },
    { label: 'Gallery Photos', value: gallery.length, sub: 'Kitchen & food showcase', icon: ImageIcon },
    { label: 'Testimonials', value: testimonials.length, sub: 'Customer feedback', icon: MessageSquareQuote },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-brown">Dashboard Overview</h2>
        <p className="text-sm text-brown-light">
          Manage your Sri Sai Fresh Foods brand showcase, products, gallery, and store details.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-2xl bg-white p-5 border border-brown/10 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-brown-light">
                  {stat.label}
                </span>
                <div className="rounded-xl bg-orange/10 p-2 text-orange">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 font-display text-3xl font-bold text-brown">{stat.value}</p>
              <p className="mt-1 text-xs text-green font-medium">{stat.sub}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
