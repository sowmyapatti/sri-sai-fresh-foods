import { useState, type FormEvent } from 'react';
import { Plus, Trash2, Pencil } from 'lucide-react';
import { adminStorage } from '../../utils/adminStorage';
import { galleryApi } from '../../services/api';
import type { GalleryItem } from '../../data/mockGallery';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { ImageDropzone } from './ImageDropzone';

const GALLERY_CATS: Array<GalleryItem['category']> = [
  'Fresh Batters',
  'Ready-made Foods',
  'Amaravathi Pickles',
  'Karam Podi',
  'Shop & Preparation',
];

export function AdminGallery() {
  const [items, setItems] = useState<GalleryItem[]>(() => adminStorage.getGallery());
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GalleryItem['category']>('Fresh Batters');
  const [image, setImage] = useState('');

  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState<GalleryItem['category']>('Fresh Batters');
  const [editImage, setEditImage] = useState('');

  const persist = (next: GalleryItem[]) => {
    setItems(next);
    adminStorage.saveGallery(next);
  };

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!title || !image) return;
    const newItem: GalleryItem = { id: `gal-${Date.now()}`, title, category, image };
    persist([newItem, ...items]);
    try {
      await galleryApi.create({ title, category, image });
    } catch {
      // Fallback to localStorage if backend is offline
    }
    setTitle('');
    setImage('');
  };

  const openEdit = (item: GalleryItem) => {
    setEditingItem(item);
    setEditTitle(item.title);
    setEditCategory(item.category);
    setEditImage(item.image);
  };

  const handleEditSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    const updated: GalleryItem = {
      ...editingItem,
      title: editTitle,
      category: editCategory,
      image: editImage,
    };
    persist(items.map((i) => (i.id === editingItem.id ? updated : i)));
    try {
      await galleryApi.update(editingItem.id, {
        title: editTitle,
        category: editCategory,
        image: editImage,
      });
    } catch {
      // Fallback to localStorage if backend is offline
    }
    setEditingItem(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-brown">Gallery Management</h2>
        <p className="text-sm text-brown-light">Add or remove food, kitchen, and shop photographs.</p>
      </div>

      <form onSubmit={handleAdd} className="rounded-2xl bg-white p-5 border border-brown/10 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Photo Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          <div>
            <label className="block text-sm font-medium text-brown mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as GalleryItem['category'])}
              className="w-full rounded-xl border border-brown/20 bg-white px-3 py-2.5 text-sm text-brown"
            >
              {GALLERY_CATS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        <ImageDropzone label="Drop Photo Here" value={image} onChange={setImage} />
        <Button type="submit" variant="primary">
          <Plus className="h-4 w-4" />
          Add Photo
        </Button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.id} className="rounded-2xl bg-white overflow-hidden border border-brown/10 shadow-sm">
            <img src={item.image} alt={item.title} className="aspect-4/3 w-full object-cover" />
            <div className="p-4 flex items-center justify-between gap-2">
              <div>
                <Badge variant="orange" className="mb-1">{item.category}</Badge>
                <p className="font-semibold text-sm text-brown">{item.title}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="rounded-lg p-2 text-brown-light hover:bg-cream cursor-pointer"
                  aria-label="Edit photo"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    persist(items.filter((i) => i.id !== item.id));
                    try {
                      await galleryApi.remove(item.id);
                    } catch {
                      // Fallback to localStorage if backend is offline
                    }
                  }}
                  className="rounded-lg p-2 text-red-600 hover:bg-red-50 cursor-pointer"
                  aria-label="Delete photo"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={Boolean(editingItem)}
        onClose={() => setEditingItem(null)}
        title="Edit Gallery Photo"
      >
        <form onSubmit={handleEditSave} className="space-y-4">
          <Input
            label="Photo Title"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            required
          />
          <div>
            <label className="block text-sm font-medium text-brown mb-1">Category</label>
            <select
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value as GalleryItem['category'])}
              className="w-full rounded-xl border border-brown/20 bg-white px-3 py-2.5 text-sm text-brown"
            >
              {GALLERY_CATS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <ImageDropzone
            label="Drop New Image or Click to Replace"
            value={editImage}
            onChange={setEditImage}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setEditingItem(null)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
