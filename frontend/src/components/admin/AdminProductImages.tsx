import { useState } from 'react';
import { adminStorage, type AdminProduct } from '../../utils/adminStorage';
import { productsApi } from '../../services/api';
import { Button } from '../common/Button';
import { ImageDropzone } from './ImageDropzone';

export function AdminProductImages() {
  const [products, setProducts] = useState<AdminProduct[]>(() => adminStorage.getProducts());
  const [savedMsg, setSavedMsg] = useState('');

  const handleImageChange = async (id: string, url: string) => {
    const next = products.map((p) => (p.id === id ? { ...p, image: url } : p));
    setProducts(next);
    adminStorage.saveProducts(next);
    const updated = next.find((p) => p.id === id);
    try {
      if (updated) await productsApi.update(id, updated);
      setSavedMsg('Image updated on website & PostgreSQL!');
    } catch {
      setSavedMsg('Image updated on website (local cache)!');
    }
    setTimeout(() => setSavedMsg(''), 2500);
  };

  const handleSaveAll = () => {
    adminStorage.saveProducts(products);
    setSavedMsg('All product images saved!');
    setTimeout(() => setSavedMsg(''), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-brown">Product Image Management</h2>
          <p className="text-sm text-brown-light">
            Drag & drop an image onto any product card to update it immediately on the main website.
          </p>
        </div>
        <Button variant="primary" onClick={handleSaveAll}>Save All Images</Button>
      </div>

      {savedMsg && <p className="text-sm font-semibold text-green">{savedMsg}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="rounded-2xl bg-white p-4 border border-brown/10 shadow-sm space-y-3">
            <p className="font-display font-bold text-brown">{product.name}</p>
            <ImageDropzone
              value={product.image}
              onChange={(dataUrl) => handleImageChange(product.id, dataUrl)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
