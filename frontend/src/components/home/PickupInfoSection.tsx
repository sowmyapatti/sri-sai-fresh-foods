import { MapPin, Clock, ShoppingBag } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';

export function PickupInfoSection() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="Shop Pickup Information"
          subtitle="We operate exclusively on a fresh-pickup model in Hyderabad so your food never sits in transit."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-cream-light p-6 border border-brown/10">
            <ShoppingBag className="h-7 w-7 text-orange mb-3" />
            <h3 className="font-display text-lg font-bold text-brown">1. Order via WhatsApp</h3>
            <p className="mt-2 text-sm text-brown-light">
              Add your favourite batters, pickles, or podis to cart and send your order with your preferred pickup time.
            </p>
          </div>

          <div className="rounded-2xl bg-cream-light p-6 border border-brown/10">
            <Clock className="h-7 w-7 text-orange mb-3" />
            <h3 className="font-display text-lg font-bold text-brown">2. Pickup Timings</h3>
            <p className="mt-2 text-sm text-brown-light">
              Open daily from <strong>6:00 AM to 11:00 PM</strong>. Morning & evening slots available for freshly packed orders.
            </p>
          </div>

          <div className="rounded-2xl bg-cream-light p-6 border border-brown/10">
            <MapPin className="h-7 w-7 text-orange mb-3" />
            <h3 className="font-display text-lg font-bold text-brown">3. Hyderabad Store</h3>
            <p className="mt-2 text-sm text-brown-light">
              Sri Sai Fresh Foods, Hyderabad, Telangana, India. Pay directly at the counter when you pick up.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
