import { useEffect, useState } from 'react';
import {
  productsApi,
  categoriesApi,
  galleryApi,
  testimonialsApi,
  storeApi,
} from '../services/api';
import { adminStorage } from '../utils/adminStorage';

const SYNC_EVENT = 'ssff-data-updated';

export async function syncAllFromBackend() {
  try {
    const [prodRes, catRes, galRes, testRes, storeRes] = await Promise.allSettled([
      productsApi.getAll(),
      categoriesApi.getAll(),
      galleryApi.getAll(),
      testimonialsApi.getAll(),
      storeApi.get(),
    ]);

    if (prodRes.status === 'fulfilled' && prodRes.value.data?.data?.length) {
      const remote = prodRes.value.data.data;
      const local = adminStorage.getProducts();
      const merged = local.map((item) => {
        const match = remote.find((r) => r.slug === item.slug || String(r.id) === String(item.id));
        return match ? { ...item, ...match } : item;
      });
      const extra = remote.filter((r) => !local.some((l) => l.slug === r.slug || String(l.id) === String(r.id)));
      adminStorage.saveProducts([...extra, ...merged]);
    }
    if (catRes.status === 'fulfilled' && catRes.value.data?.data?.length) {
      const remote = catRes.value.data.data;
      const local = adminStorage.getCategories();
      const merged = local.map((item) => {
        const match = remote.find((r) => r.title === item.title);
        return match ? { ...item, ...match } : item;
      });
      adminStorage.saveCategories(merged);
    }
    if (galRes.status === 'fulfilled' && galRes.value.data?.data?.length) {
      const remote = galRes.value.data.data;
      const local = adminStorage.getGallery();
      const merged = local.map((item) => {
        const match = remote.find((r) => r.title === item.title || String(r.id) === String(item.id));
        return match ? { ...item, ...match } : item;
      });
      const extra = remote.filter((r) => !local.some((l) => l.title === r.title || String(l.id) === String(r.id)));
      adminStorage.saveGallery([...extra, ...merged]);
    }
    if (testRes.status === 'fulfilled' && testRes.value.data?.data?.length) {
      adminStorage.saveTestimonials(testRes.value.data.data);
    }
    if (storeRes.status === 'fulfilled' && storeRes.value.data?.data?.settings) {
      adminStorage.saveContent(storeRes.value.data.data.settings);
    }

    window.dispatchEvent(new Event(SYNC_EVENT));
  } catch {
    // Fallback to localStorage/mock data if backend is unreachable
  }
}

export function useSyncedData<T>(getter: () => T): T {
  const [data, setData] = useState<T>(() => getter());

  useEffect(() => {
    const handleUpdate = () => setData(getter());
    window.addEventListener(SYNC_EVENT, handleUpdate);
    return () => window.removeEventListener(SYNC_EVENT, handleUpdate);
  }, [getter]);

  return data;
}
