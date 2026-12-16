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
      adminStorage.saveProducts(prodRes.value.data.data);
    }
    if (catRes.status === 'fulfilled' && catRes.value.data?.data?.length) {
      adminStorage.saveCategories(catRes.value.data.data);
    }
    if (galRes.status === 'fulfilled' && galRes.value.data?.data?.length) {
      adminStorage.saveGallery(galRes.value.data.data);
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
