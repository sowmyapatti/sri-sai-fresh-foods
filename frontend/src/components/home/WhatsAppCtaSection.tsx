import { MessageCircle } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { getWhatsAppEnquiryUrl } from '../../data/storeConfig';

const WHATSAPP_URL = getWhatsAppEnquiryUrl(
  'Hello Sri Sai Fresh Foods! I would like to place a pickup order.'
);

export function WhatsAppCtaSection() {
  return (
    <section className="py-16 bg-cream-light">
      <Container>
        <div className="rounded-3xl bg-brown px-6 py-12 sm:px-12 sm:py-16 text-center text-white shadow-xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Ready to Taste Fresh Homemade Food?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-cream/85 text-base sm:text-lg">
            Place your order on WhatsApp in seconds and pick it up fresh from our Hyderabad store.
          </p>
          <div className="mt-8 flex justify-center">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <Button size="lg" variant="secondary">
                <MessageCircle className="h-5 w-5" />
                Order Now on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
