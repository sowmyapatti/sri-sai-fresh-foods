import { useState } from 'react';
import { adminStorage } from '../../utils/adminStorage';
import { categoriesApi } from '../../services/api';
import type { CategoryInfo } from '../../data/mockProducts';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { ImageDropzone } from './ImageDropzone';

export function AdminCategories() {
  const [categories, setCategories] = useState<CategoryInfo[]>(() => adminStorage.getCategories());
  const [savedMsg, setSavedMsg] = useState('');

  const handleChange = (index: number, field: 'description' | 'image', value: string) => {
    const next = categories.map((cat, i) => (i === index ? { ...cat, [field]: value } : cat));
    setCategories(next);
  };

  const handleSave = async () => {
    adminStorage.saveCategories(categories);
    try {
      await categoriesApi.updateAll(categories);
      setSavedMsg('Categories saved to PostgreSQL!');
    } catch {
      setSavedMsg('Saved locally (start backend to sync with PostgreSQL).');
    }
    setTimeout(() => setSavedMsg(''), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-brown">Category Management</h2>
          <p className="text-sm text-brown-light">Manage the 4 core Sri Sai Fresh Foods categories.</p>
        </div>
        <Button variant="primary" onClick={handleSave}>Save Changes</Button>
      </div>

      {savedMsg && <p className="text-sm font-semibold text-green">{savedMsg}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat, idx) => (
          <div key={cat.title} className="rounded-2xl bg-white p-5 border border-brown/10 shadow-sm space-y-3">
            <h3 className="font-display text-lg font-bold text-brown">{cat.title}</h3>
            <Input
              label="Category Image URL"
              value={cat.image}
              onChange={(e) => handleChange(idx, 'image', e.target.value)}
            />
            <ImageDropzone
              label="Or Drop Category Image Here"
              value={cat.image}
              onChange={(dataUrl) => handleChange(idx, 'image', dataUrl)}
            />
            <div>
              <label className="block text-sm font-medium text-brown mb-1">Description</label>
              <textarea
                rows={2}
                value={cat.description}
                onChange={(e) => handleChange(idx, 'description', e.target.value)}
                className="w-full rounded-xl border border-brown/20 p-3 text-sm text-brown"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
