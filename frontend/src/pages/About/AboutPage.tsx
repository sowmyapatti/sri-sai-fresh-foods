import { Link } from 'react-router-dom';
import { Award, Clock, Leaf, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Button } from '../../components/common/Button';
import { STORE_CONFIG, getWhatsAppEnquiryUrl } from '../../data/storeConfig';

export function AboutPage() {
  return (
    <div className="bg-cream py-12 sm:py-16">
      <Container>
        <SectionHeading
          eyebrow="Our Story & Heritage"
          title="About Sri Sai Fresh Foods"
          subtitle="Serving Balaji Nagar, Kukatpally with live-ground batters, handmade chapathis & parotas, authentic Amaravathi pickles, and aromatic karam podis."
        />

        {/* Story & Proprietor */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 overflow-hidden rounded-3xl border-4 border-white shadow-lg aspect-4/3">
            <img
              src="/assets/grinder-machine.jpg"
              alt="Live wet grinding machine at Sri Sai Fresh Foods"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block rounded-full bg-orange/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-dark">
              Proprietor: {STORE_CONFIG.ownerName}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-brown">
              Live Wet Grinding & Authentic Homemade Taste
            </h2>
            <p className="text-brown-light leading-relaxed">
              At <strong className="text-orange">{STORE_CONFIG.businessName}</strong>, we believe great South Indian food begins with pure, freshly ground ingredients. Located opposite to Friday Market Road in Balaji Nagar, Kukatpally, our shop features traditional wet grinders where we prepare <strong>live dosa, idly, ragi dosa, and vada batters</strong> right in front of our customers.
            </p>
            <p className="text-brown-light leading-relaxed">
              Alongside our live batters, we offer soft ready-made chapathis and parotas, 250g jars of traditional Amaravathi pickles (Mango, Pandu Mirchi, Tomato, Gongura, Garlic, and Chicken), and freshly roasted Karam Podis.
            </p>
          </div>
        </div>

        {/* Values Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Clock,
              title: 'Live In-Shop Grinding',
              desc: 'Watch your batter ground fresh on our wet grinders—zero preservatives, zero soda.',
            },
            {
              icon: Leaf,
              title: 'Pure Ingredients',
              desc: 'Carefully sourced rice, urad dal, cold-pressed oils, and sun-dried Guntur chillies.',
            },
            {
              icon: ShieldCheck,
              title: 'Hygienic Kitchen',
              desc: 'Cleanliness and food-grade packaging maintained at every step.',
            },
            {
              icon: Award,
              title: 'Traditional Recipes',
              desc: 'Authentic Andhra & Telangana flavours crafted for everyday family meals.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-2xl bg-white p-6 border border-brown/10 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange/10 text-orange mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-brown">{item.title}</h3>
                <p className="mt-2 text-sm text-brown-light leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Visit CTA */}
        <div className="mt-16 rounded-3xl bg-brown p-8 sm:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              Visit Our Shop in Balaji Nagar, Kukatpally
            </h3>
            <p className="mt-2 text-sm text-cream/85">
              {STORE_CONFIG.addressLine1}, {STORE_CONFIG.addressLine2}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact">
              <Button variant="primary" size="lg">
                <MapPin className="h-4 w-4" />
                Get Directions
              </Button>
            </Link>
            <a href={getWhatsAppEnquiryUrl()} target="_blank" rel="noreferrer">
              <Button variant="secondary" size="lg">
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </Button>
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}
