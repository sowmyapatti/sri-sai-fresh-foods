import { Routes, Route } from 'react-router-dom';
import { CustomerLayout } from '../layouts/CustomerLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { HomePage } from '../pages/Home/HomePage';
import { ProductsPage } from '../pages/Products/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetails/ProductDetailsPage';
import { AboutPage } from '../pages/About/AboutPage';
import { ContactPage } from '../pages/Contact/ContactPage';
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { AdminLoginPage } from '../pages/admin/AdminLoginPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<CustomerLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/fresh-batters" element={<ProductsPage initialCategory="Fresh Batters" />} />
        <Route path="/products/ready-made-foods" element={<ProductsPage initialCategory="Ready-made Foods" />} />
        <Route path="/products/amaravathi-pickles" element={<ProductsPage initialCategory="Amaravathi Pickles" />} />
        <Route path="/products/karam-podi" element={<ProductsPage initialCategory="Karam Podi" />} />
        <Route path="/products/:slug" element={<ProductDetailsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/visit-shop" element={<ContactPage />} />
      </Route>

      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboardPage />} />
      </Route>
    </Routes>
  );
}
