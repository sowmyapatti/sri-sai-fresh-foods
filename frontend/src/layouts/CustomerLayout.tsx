import { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Search, MessageCircle, Menu, X, MapPin, Clock } from 'lucide-react';
import { Container } from '../components/common/Container';
import { BrandLogo } from '../components/common/BrandLogo';

const WHATSAPP_URL =
  'https://wa.me/919502456563?text=Hello%20Sri%20Sai%20Fresh%20Foods!%20I%20would%20like%20to%20place%20a%20pickup%20order.';

export function CustomerLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-cream text-brown">
      {/* 1. Announcement Bar */}
      <div className="bg-green text-white text-xs sm:text-sm py-2 px-4 text-center font-medium">
        Freshly Prepared Daily in Hyderabad • Shop Pickup Only • Order Easily on WhatsApp
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-brown/10 bg-cream/95 backdrop-blur">
        <Container className="flex min-h-32 py-2 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-4 shrink-0">
            <BrandLogo size="lg" className="rounded-full mix-blend-multiply" />
            <div className="flex flex-col">
              <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-wide leading-none text-brown">
                Sri Sai <span className="text-orange">Fresh Foods</span>
              </span>
              <span className="mt-1 text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-green">
                Live Batters • Homemade Pickles & Podis
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold">
            <Link to="/" className="hover:text-orange transition-colors">Home</Link>
            <Link to="/products" className="hover:text-orange transition-colors">Our Items</Link>
            <Link to="/about" className="hover:text-orange transition-colors">About Us</Link>
            <Link to="/contact" className="hover:text-orange transition-colors">Contact Us</Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => navigate('/products')}
              aria-label="Search items"
              className="rounded-xl p-2.5 text-brown hover:bg-white transition-colors cursor-pointer"
            >
              <Search className="h-5 w-5" />
            </button>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-green px-3.5 py-2 text-sm font-semibold text-white hover:bg-green-dark transition-colors shadow-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="lg:hidden rounded-xl p-2 text-brown hover:bg-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-brown/10 bg-cream-light px-4 py-4 space-y-3 text-sm font-semibold">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">Home</Link>
            <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">Our Items</Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">About Us</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">Contact Us</Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-green px-4 py-2 text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Order on WhatsApp
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* 11. Footer */}
      <footer className="border-t border-brown/10 bg-brown text-cream pt-14 pb-8">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-cream/15">
            <div className="space-y-4">
              <div className="inline-block rounded-xl bg-white p-2">
                <BrandLogo size="sm" />
              </div>
              <p className="text-sm text-cream/80 leading-relaxed">
                Authentic homemade batters, ready-made foods, Amaravathi pickles, and karam podi crafted fresh daily in Hyderabad.
              </p>
            </div>

            <div>
              <h4 className="font-display text-base font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-cream/80">
                <li><Link to="/" className="hover:text-orange transition-colors">Home</Link></li>
                <li><Link to="/products" className="hover:text-orange transition-colors">Our Items</Link></li>
                <li><Link to="/about" className="hover:text-orange transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-orange transition-colors">Contact & Pickup</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-base font-semibold text-white mb-4">Categories</h4>
              <ul className="space-y-2 text-sm text-cream/80">
                <li><Link to="/products" className="hover:text-orange transition-colors">Fresh Batters</Link></li>
                <li><Link to="/products" className="hover:text-orange transition-colors">Ready-made Foods</Link></li>
                <li><Link to="/products" className="hover:text-orange transition-colors">Amaravathi Pickles</Link></li>
                <li><Link to="/products" className="hover:text-orange transition-colors">Karam Podi</Link></li>
              </ul>
            </div>

            <div className="space-y-3 text-sm text-cream/80">
              <h4 className="font-display text-base font-semibold text-white mb-4">Pickup Store</h4>
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-orange shrink-0 mt-0.5" />
                <span>Opp. Friday Market Road, Balaji Nagar, Kukatpally, Hyderabad</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-orange shrink-0 mt-0.5" />
                <span>Mon – Sun: 6:00 AM – 11:00 PM</span>
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-green px-4 py-2 text-xs font-semibold text-white hover:bg-green-dark transition-colors mt-2"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/65">
            <p>© {new Date().getFullYear()} Sri Sai Fresh Foods. All rights reserved.</p>
            <p>Shop Pickup Only • WhatsApp Ordering</p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
