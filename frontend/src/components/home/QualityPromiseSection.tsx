import { CheckCircle2 } from 'lucide-react';
import { Container } from '../common/Container';

const PROMISES = [
  'No artificial colours, flavours, or chemical preservatives',
  'Stone-ground batters for authentic texture and fermentation',
  'Sun-dried spices & cold-pressed oils in Amaravathi pickles',
  'Freshly packed to order for convenient Hyderabad shop pickup',
];

export function QualityPromiseSection() {
  return (
    <section className="py-16 sm:py-20 bg-green text-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-cream/80">
              Our Quality Promise
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              Pure Homemade Goodness in Every Pack
            </h2>
            <p className="mt-4 text-cream/85 leading-relaxed">
              We never compromise on ingredient quality. Every batch of batter, chapathi, pickle, and karam podi is made with the same care we give to our own family.
            </p>
            <ul className="mt-6 space-y-3">
              {PROMISES.map((promise) => (
                <li key={promise} className="flex items-start gap-3 text-sm sm:text-base text-cream">
                  <CheckCircle2 className="h-5 w-5 text-orange shrink-0 mt-0.5" />
                  <span>{promise}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border-4 border-white/20 shadow-xl aspect-4/3">
              <img
                src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80"
                alt="Traditional South Indian idly and chutney"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
