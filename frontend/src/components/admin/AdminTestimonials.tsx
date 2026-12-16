import { useState, type FormEvent } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { adminStorage } from '../../utils/adminStorage';
import { testimonialsApi } from '../../services/api';
import type { Testimonial } from '../home/TestimonialsSection';
import { Input } from '../common/Input';
import { Button } from '../common/Button';

export function AdminTestimonials() {
  const [items, setItems] = useState<Testimonial[]>(() => adminStorage.getTestimonials());
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [rating, setRating] = useState('');
  const [quote, setQuote] = useState('');

  const persist = (next: Testimonial[]) => {
    setItems(next);
    adminStorage.saveTestimonials(next);
  };

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!quote.trim()) return;
    const payload = {
      quote: quote.trim(),
      ...(name.trim() ? { name: name.trim() } : {}),
      ...(location.trim() ? { location: location.trim() } : {}),
      ...(rating ? { rating: Math.min(5, Math.max(1, Number(rating))) } : {}),
    };
    const newItem: Testimonial = { id: `rev-${Date.now()}`, ...payload };
    persist([newItem, ...items]);
    try {
      await testimonialsApi.create(payload);
    } catch {
      // Fallback to localStorage if backend is offline
    }
    setName('');
    setLocation('');
    setRating('');
    setQuote('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-brown">Customer Testimonials</h2>
        <p className="text-sm text-brown-light">Add genuine customer feedback (name and rating are optional).</p>
      </div>

      <form onSubmit={handleAdd} className="rounded-2xl bg-white p-5 border border-brown/10 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input label="Customer Name (optional)" value={name} onChange={(e) => setName(e.target.value)} />
          <Input label="Location (optional)" value={location} onChange={(e) => setLocation(e.target.value)} />
          <Input label="Star Rating 1–5 (optional)" type="number" min={1} max={5} value={rating} onChange={(e) => setRating(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-brown mb-1">Customer Feedback</label>
          <textarea
            rows={2}
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            className="w-full rounded-xl border border-brown/20 p-3 text-sm text-brown"
            required
          />
        </div>
        <Button type="submit" variant="primary">
          <Plus className="h-4 w-4" />
          Add Testimonial
        </Button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-2xl bg-white p-5 border border-brown/10 shadow-sm flex justify-between gap-4">
            <div>
              <p className="text-sm text-brown italic">"{item.quote}"</p>
              <p className="mt-2 text-xs font-bold text-brown">
                {item.name || 'Verified Pickup Customer'} {item.location ? `• ${item.location}` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={async () => {
                persist(items.filter((i) => i.id !== item.id));
                try {
                  await testimonialsApi.remove(item.id);
                } catch {
                  // Fallback to localStorage if backend is offline
                }
              }}
              className="rounded-lg p-2 text-red-600 hover:bg-red-50 self-start cursor-pointer"
              aria-label="Delete testimonial"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
