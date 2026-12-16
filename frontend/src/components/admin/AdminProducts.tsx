import { useState, type FormEvent } from 'react';
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import { adminStorage, type AdminProduct } from '../../utils/adminStorage';
import { productsApi } from '../../services/api';
import type { ProductCategory } from '../../types/product';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { ImageDropzone } from './ImageDropzone';

const CATEGORIES: ProductCategory[] = [
  'Fresh Batters',
  'Ready-made Foods',
  'Amaravathi Pickles',
  'Karam Podi',
];

export function AdminProducts() {
  const [products, setProducts] = useState<AdminProduct[]>(() => adminStorage.getProducts());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Fresh Batters');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [packageLabel, setPackageLabel] = useState('500g');
  const [packagePrice, setPackagePrice] = useState('50');
  const [ingredients, setIngredients] = useState('');
  const [storageInfo, setStorageInfo] = useState('');
  const [published, setPublished] = useState(true);

  const persist = (next: AdminProduct[]) => {
    setProducts(next);
    adminStorage.saveProducts(next);
  };

  const openAddModal = () => {
    setEditingId(null);
    setName('');
    setCategory('Fresh Batters');
    setDescription('');
    setImage('https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80');
    setPackageLabel('500g');
    setPackagePrice('50');
    setIngredients('');
    setStorageInfo('');
    setPublished(true);
    setIsModalOpen(true);
  };

  const openEditModal = (product: AdminProduct) => {
    setEditingId(product.id);
    setName(product.name);
    setCategory(product.category);
    setDescription(product.description);
    setImage(product.image);
    setPackageLabel(product.variants[0]?.label ?? '500g');
    setPackagePrice(String(product.variants[0]?.price ?? 50));
    setIngredients(product.ingredients ?? '');
    setStorageInfo(product.storageInfo ?? '');
    setPublished(product.published);
    setIsModalOpen(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    const slug = name.toLowerCase().trim().replace(/\s+/g, '-');
    const priceNum = Math.max(1, Number(packagePrice) || 50);

    if (editingId) {
      const updatedFields = {
        name,
        slug,
        category,
        description,
        image,
        ingredients,
        storageInfo,
        published,
        variants: [{ id: `${editingId}-v1`, label: packageLabel, price: priceNum, inStock: true }],
      };
      const next = products.map((p) =>
        p.id === editingId ? { ...p, ...updatedFields } : p
      );
      persist(next);
      try {
        await productsApi.update(editingId, updatedFields);
      } catch {
        // Fallback to localStorage if backend is offline
      }
    } else {
      const id = `prod-${Date.now()}`;
      const newProduct: AdminProduct = {
        id,
        name,
        slug,
        category,
        description,
        image,
        ingredients,
        storageInfo,
        published,
        variants: [{ id: `${id}-v1`, label: packageLabel, price: priceNum, inStock: true }],
      };
      persist([newProduct, ...products]);
      try {
        await productsApi.create(newProduct);
      } catch {
        // Fallback to localStorage if backend is offline
      }
    }
    setIsModalOpen(false);
  };

  const togglePublish = async (id: string) => {
    const target = products.find((p) => p.id === id);
    const nextPublished = !target?.published;
    persist(products.map((p) => (p.id === id ? { ...p, published: nextPublished } : p)));
    try {
      if (target) await productsApi.update(id, { ...target, published: nextPublished });
    } catch {
      // Fallback to localStorage if backend is offline
    }
  };

  const handleDelete = async (id: string) => {
    persist(products.filter((p) => p.id !== id));
    try {
      await productsApi.remove(id);
    } catch {
      // Fallback to localStorage if backend is offline
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-brown">Product Management</h2>
          <p className="text-sm text-brown-light">Add, edit, publish/unpublish, and manage product details.</p>
        </div>
        <Button variant="primary" onClick={openAddModal}>
          <Plus className="h-4 w-4" />
          Add Product
        </Button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-brown/10 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-brown/10 bg-cream-light text-xs uppercase text-brown-light">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Package & Price</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brown/10">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-cream-light/50">
                <td className="px-4 py-3 flex items-center gap-3">
                  <img src={product.image} alt={product.name} className="h-10 w-10 rounded-lg object-cover bg-cream" />
                  <div>
                    <p className="font-semibold text-brown">{product.name}</p>
                    <p className="text-xs text-brown-light line-clamp-1">{product.description}</p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <Badge variant="fresh">{product.category}</Badge>
                </td>
                <td className="px-4 py-3 text-brown">
                  {product.variants[0]?.label} — ₹{product.variants[0]?.price}
                </td>
                <td className="px-4 py-3">
                  <Badge variant={product.published ? 'fresh' : 'neutral'}>
                    {product.published ? 'Published' : 'Unpublished'}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => togglePublish(product.id)}
                      title={product.published ? 'Unpublish' : 'Publish'}
                      className="rounded-lg p-1.5 text-brown-light hover:bg-cream cursor-pointer"
                    >
                      {product.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(product)}
                      title="Edit"
                      className="rounded-lg p-1.5 text-brown-light hover:bg-cream cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(product.id)}
                      title="Delete"
                      className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? 'Edit Product' : 'Add New Product'}
      >
        <form onSubmit={handleSave} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
          <Input label="Product Name" value={name} onChange={(e) => setName(e.target.value)} required />

          <div>
            <label className="block text-sm font-medium text-brown mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ProductCategory)}
              className="w-full rounded-xl border border-brown/20 bg-white px-3 py-2.5 text-sm text-brown"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-brown mb-1">Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-brown/20 bg-white p-3 text-sm text-brown"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input label="Package Size" value={packageLabel} onChange={(e) => setPackageLabel(e.target.value)} required />
            <Input label="Price (₹)" type="number" value={packagePrice} onChange={(e) => setPackagePrice(e.target.value)} required />
          </div>

          <Input label="Ingredients" value={ingredients} onChange={(e) => setIngredients(e.target.value)} />
          <Input label="Storage Information" value={storageInfo} onChange={(e) => setStorageInfo(e.target.value)} />

          <ImageDropzone
            label="Product Image (Drag & Drop or Click)"
            value={image}
            onChange={setImage}
          />

          <label className="flex items-center gap-2 text-sm font-medium text-brown">
            <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} className="accent-orange" />
            Publish on website
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Product</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
