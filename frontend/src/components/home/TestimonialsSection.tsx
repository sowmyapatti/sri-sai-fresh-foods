import { Star, Quote } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { adminStorage } from '../../utils/adminStorage';
import { useSyncedData } from '../../hooks/useSyncedData';

export interface Testimonial {
  id: string;
  quote: string;
  name?: string;
  location?: string;
  rating?: number;
}

export function TestimonialsSection() {
  const testimonials = useSyncedData(adminStorage.getTestimonials);
  return (
    <section className="py-16 sm:py-20 bg-cream">
      <Container>
        <SectionHeading
          eyebrow="Happy Families"
          title="Customer Testimonials"
          subtitle="Trusted by households across Hyderabad for daily fresh batters and authentic pickles."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl bg-white p-6 border border-brown/10 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Quote className="h-5 w-5 text-orange/60" />
                  {typeof t.rating === 'number' && t.rating > 0 && (
                    <div className="flex gap-1 text-orange">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-orange" />
                      ))}
                    </div>
                  )}
                </div>
                <p className="text-sm text-brown-light leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-brown/10">
                <p className="font-display font-bold text-brown">
                  {t.name || 'Verified Pickup Customer'}
                </p>
                {t.location && (
                  <p className="text-xs text-brown-light">{t.location}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
