import { Outlet, Link } from 'react-router-dom';
import { LayoutDashboard, Package, ArrowLeft } from 'lucide-react';

export function AdminLayout() {
  return (
    <div className="min-h-screen flex bg-cream-light text-brown">
      <aside className="hidden md:flex w-64 flex-col border-r border-brown/10 bg-white p-5">
        <div className="mb-8">
          <p className="font-display text-lg font-bold text-brown">Sri Sai Admin</p>
          <p className="text-xs text-brown-light">Store Management</p>
        </div>

        <nav className="flex-1 space-y-1 text-sm font-medium">
          <Link
            to="/admin"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 bg-cream text-brown"
          >
            <LayoutDashboard className="h-4 w-4 text-orange" />
            Dashboard
          </Link>
          <Link
            to="/products"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-brown-light hover:bg-cream/60"
          >
            <Package className="h-4 w-4" />
            Catalog Preview
          </Link>
        </nav>

        <Link
          to="/"
          className="flex items-center gap-2 text-xs font-medium text-brown-light hover:text-orange"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Storefront
        </Link>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-brown/10 bg-white px-6 flex items-center justify-between">
          <h1 className="text-base font-semibold">Admin Dashboard</h1>
          <span className="rounded-full bg-green/10 px-3 py-1 text-xs font-medium text-green">
            Hyderabad Store
          </span>
        </header>
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
