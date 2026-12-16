import { useState } from 'react';
import { AdminOverview } from '../../components/admin/AdminOverview';
import { AdminProducts } from '../../components/admin/AdminProducts';
import { AdminCategories } from '../../components/admin/AdminCategories';
import { AdminProductImages } from '../../components/admin/AdminProductImages';
import { AdminGallery } from '../../components/admin/AdminGallery';
import { AdminTestimonials } from '../../components/admin/AdminTestimonials';
import { AdminContentSettings, type ContentTab } from '../../components/admin/AdminContentSettings';

type AdminModule =
  | 'overview'
  | 'products'
  | 'categories'
  | 'product-images'
  | 'gallery'
  | 'testimonials'
  | ContentTab;

const MODULES: Array<{ id: AdminModule; label: string }> = [
  { id: 'overview', label: '1. Overview' },
  { id: 'products', label: '2. Products' },
  { id: 'categories', label: '3. Categories' },
  { id: 'product-images', label: '4. Product Images' },
  { id: 'gallery', label: '5. Gallery' },
  { id: 'testimonials', label: '6. Testimonials' },
  { id: 'about', label: '7. About Us' },
  { id: 'banner', label: '8. Homepage Banner' },
  { id: 'contact', label: '9. Contact Info' },
  { id: 'hours', label: '10. Business Hours' },
  { id: 'address', label: '11. Shop Address' },
  { id: 'whatsapp', label: '12. WhatsApp Number' },
  { id: 'social', label: '13. Social Links' },
  { id: 'profile', label: '14. Admin Profile' },
];

export function AdminDashboardPage() {
  const [activeModule, setActiveModule] = useState<AdminModule>('overview');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 rounded-2xl bg-white p-3 border border-brown/10 shadow-sm">
        {MODULES.map((mod) => (
          <button
            key={mod.id}
            type="button"
            onClick={() => setActiveModule(mod.id)}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeModule === mod.id
                ? 'bg-orange text-white shadow-xs'
                : 'bg-cream-light text-brown hover:bg-cream'
            }`}
          >
            {mod.label}
          </button>
        ))}
      </div>

      {activeModule === 'overview' && <AdminOverview />}
      {activeModule === 'products' && <AdminProducts />}
      {activeModule === 'categories' && <AdminCategories />}
      {activeModule === 'product-images' && <AdminProductImages />}
      {activeModule === 'gallery' && <AdminGallery />}
      {activeModule === 'testimonials' && <AdminTestimonials />}
      {(activeModule === 'about' ||
        activeModule === 'banner' ||
        activeModule === 'contact' ||
        activeModule === 'hours' ||
        activeModule === 'address' ||
        activeModule === 'whatsapp' ||
        activeModule === 'social' ||
        activeModule === 'profile') && (
        <AdminContentSettings key={activeModule} activeTab={activeModule} />
      )}
    </div>
  );
}
