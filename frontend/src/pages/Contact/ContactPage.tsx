import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Navigation,
  ExternalLink,
  Store,
} from 'lucide-react';
import { Container } from '../../components/common/Container';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Button } from '../../components/common/Button';
import { STORE_CONFIG, getWhatsAppEnquiryUrl } from '../../data/storeConfig';
import { adminStorage } from '../../utils/adminStorage';

export function ContactPage() {
  const directionsUrl = STORE_CONFIG.googleMapsUrl;
  return (
    <div className="bg-cream py-12 sm:py-16">
      <Container>
        <SectionHeading
          eyebrow="Visit Our Physical Store"
          title="Contact & Visit Sri Sai Fresh Foods"
          subtitle="We prepare everything fresh daily at our Hyderabad store. Visit us in person to pick up your fresh batters, chapathis, pickles, and karam podi."
        />

        {/* Primary Visit-Our-Shop CTA Banner */}
        <div className="mt-10 rounded-3xl bg-brown p-6 sm:p-10 text-white shadow-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange">
              <Store className="h-3.5 w-3.5" />
              Shop Pickup Only
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Visit Our Shop in Hyderabad Today
            </h2>
            <p className="text-sm sm:text-base text-cream/85">
              {STORE_CONFIG.addressLine1}, {STORE_CONFIG.addressLine2}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a href={directionsUrl} target="_blank" rel="noreferrer">
              <Button size="lg" variant="primary">
                <Navigation className="h-4 w-4" />
                Get Directions
              </Button>
            </a>
            <a href={STORE_CONFIG.phoneHref}>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                <Phone className="h-4 w-4" />
                Call Now
              </Button>
            </a>
            <a href={getWhatsAppEnquiryUrl()} target="_blank" rel="noreferrer">
              <Button size="lg" variant="secondary">
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </Button>
            </a>
          </div>
        </div>

        {/* Details Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. Shop Address */}
          <div className="rounded-2xl bg-white p-6 border border-brown/10 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange/10 text-orange mb-4">
              <MapPin className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-brown">Shop Address</h3>
            <p className="mt-2 text-sm text-brown-light leading-relaxed">
              {STORE_CONFIG.businessName}
              <br />
              <span className="font-medium text-brown">Proprietor: {STORE_CONFIG.ownerName}</span>
              <br />
              {STORE_CONFIG.addressLine1}
              <br />
              {STORE_CONFIG.addressLine2}
            </p>
          </div>

          {/* 2. Contact Number & 3. WhatsApp Enquiry */}
          <div className="rounded-2xl bg-white p-6 border border-brown/10 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green/10 text-green mb-4">
              <Phone className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-brown">Phone & WhatsApp</h3>
            <p className="mt-2 text-sm text-brown-light">
              Call us for stock availability or pre-pack your pickup order on WhatsApp:
            </p>
            <p className="mt-2 text-base font-bold text-brown">{STORE_CONFIG.phoneDisplay}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={STORE_CONFIG.phoneHref}>
                <Button size="sm" variant="outline">
                  <Phone className="h-3.5 w-3.5" />
                  Call Now
                </Button>
              </a>
              <a href={getWhatsAppEnquiryUrl()} target="_blank" rel="noreferrer">
                <Button size="sm" variant="secondary">
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp Enquiry
                </Button>
              </a>
            </div>
          </div>

          {/* 4. Business Opening Hours */}
          <div className="rounded-2xl bg-white p-6 border border-brown/10 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange/10 text-orange mb-4">
              <Clock className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-brown">Business Opening Hours</h3>
            <ul className="mt-3 space-y-2 text-sm text-brown-light">
              {STORE_CONFIG.openingHours.map((slot) => (
                <li key={slot.days} className="flex justify-between gap-2 border-b border-brown/10 pb-1.5 last:border-none">
                  <span className="font-medium text-brown">{slot.days}</span>
                  <span>{slot.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 5. Google Maps Location & 6. Directions + 7. Social Media */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-brown/10 bg-white shadow-sm min-h-[340px]">
            <iframe
              title="Sri Sai Fresh Foods Google Maps Location"
              src={STORE_CONFIG.googleMapsEmbedUrl}
              className="h-full w-full min-h-[340px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3.5 py-2 text-xs font-semibold text-brown shadow-md hover:bg-orange hover:text-white transition-colors"
            >
              <Navigation className="h-3.5 w-3.5" />
              Open in Google Maps
            </a>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-8 border border-brown/10 shadow-sm space-y-6">
            <div>
              <h3 className="font-display text-xl font-bold text-brown">
                Directions to the Shop
              </h3>
              <p className="mt-3 text-sm text-brown-light leading-relaxed">
                {STORE_CONFIG.directionsSummary}
              </p>
              <div className="mt-5">
                <a href={directionsUrl} target="_blank" rel="noreferrer">
                  <Button variant="primary" size="md">
                    <Navigation className="h-4 w-4" />
                    Get Directions
                  </Button>
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-brown/10">
              <h4 className="font-display text-base font-bold text-brown mb-3">
                Follow Us
              </h4>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={STORE_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-cream px-4 py-2.5 text-sm font-semibold text-brown hover:bg-orange hover:text-white transition-colors"
                >
                  Instagram
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={STORE_CONFIG.socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-cream px-4 py-2.5 text-sm font-semibold text-brown hover:bg-orange hover:text-white transition-colors"
                >
                  Facebook
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={STORE_CONFIG.socialLinks.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-cream px-4 py-2.5 text-sm font-semibold text-brown hover:bg-orange hover:text-white transition-colors"
                >
                  YouTube
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
