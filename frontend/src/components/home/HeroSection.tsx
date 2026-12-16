import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';

const WHATSAPP_URL =
  'https://wa.me/919502456563?text=Hello%20Sri%20Sai%20Fresh%20Foods!%20I%20would%20like%20to%20order%20for%20shop%20pickup.';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-cream py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-green shadow-xs border border-green/15">
              <Sparkles className="h-3.5 w-3.5 text-orange" />
              Live-Ground in Kukatpally • Shop Pickup
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-brown">
              Freshness You Can Taste, Quality You Can Trust!
            </h1>

            <p className="text-base sm:text-lg text-brown-light leading-relaxed max-w-xl">
              We grind live batters fresh in our shop on traditional wet grinders. Discover fresh batters, ready-made chapathis & parotas, Amaravathi pickles, and homemade karam podis from <span className="font-bold text-orange">Sri Sai Fresh Foods</span>.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link to="/products">
                <Button size="lg" variant="primary">
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>

              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <Button size="lg" variant="secondary">
                  <MessageCircle className="h-4 w-4" />
                  Order on WhatsApp
                </Button>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden rounded-3xl shadow-2xl border-4 border-white aspect-4/3">
              <img
                src="https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=1200&q=85"
                alt="Freshly made South Indian dosa and chutneys"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brown/40 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 backdrop-blur p-4 shadow-lg flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-orange">
                    Prepared Fresh Daily
                  </p>
                  <p className="font-display text-base font-bold text-brown">
                    Zero Preservatives • 100% Homemade
                  </p>
                </div>
                <span className="rounded-xl bg-green/10 px-3 py-1.5 text-xs font-bold text-green">
                  Pickup Ready
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
