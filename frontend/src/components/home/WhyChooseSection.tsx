import { Leaf, ShieldCheck, Clock, HeartHandshake } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';

const REASONS = [
  {
    icon: Leaf,
    title: '100% Natural Ingredients',
    description: 'Pure rice, urad dal, cold-pressed oils, and hand-picked spices with zero soda or preservatives.',
  },
  {
    icon: Clock,
    title: 'Live In-Shop Wet Grinders',
    description: 'We grind batters live in our shop on traditional wet grinders so you take home peak freshness.',
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic Kitchen',
    description: 'Strict cleanliness and food-grade packaging standards maintained at every step.',
  },
  {
    icon: HeartHandshake,
    title: 'Authentic Andhra Taste',
    description: 'Traditional Amaravathi pickle and karam podi recipes passed down through generations.',
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-16 sm:py-20 bg-cream-light">
      <Container>
        <SectionHeading
          eyebrow="The Sri Sai Difference"
          title="Why Choose Sri Sai Fresh Foods?"
          subtitle="We bring the warmth and purity of a traditional Telugu kitchen straight to your table."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REASONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-6 border border-brown/10 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange/10 text-orange">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-brown">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-brown-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
