export const STORE_CONFIG = {
  businessName: 'Sri Sai Fresh Foods',
  ownerName: 'Pathi Venkata Subbaiah',
  tagline: 'Live-Ground Fresh Batters, Ready-made Foods, Amaravathi Pickles & Karam Podi',
  addressLine1: '97, Balaji Nagar Main Rd, Kukatpally Housing Board Colony',
  addressLine2: 'Balaji Nagar, Kukatpally, Hyderabad, Telangana 500072',
  phoneDisplay: '+91 95024 56563',
  phoneHref: 'tel:+919502456563',
  whatsappNumber: '919502456563',
  whatsappMessage:
    'Hello Sri Sai Fresh Foods! I would like to enquire about fresh products for shop pickup.',
  openingHours: [
    { days: 'Monday – Saturday', hours: '6:00 AM – 11:00 PM' },
    { days: 'Sunday', hours: '6:00 AM – 11:00 PM' },
  ],
  directionsSummary:
    'Located opposite to Friday Market Road, Balaji Nagar, Kukatpally, Hyderabad. Easily accessible with convenient parking outside the shop.',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=97+Balaji+Nagar+Main+Rd+Kukatpally+Housing+Board+Colony+Balaji+Nagar+Kukatpally+Hyderabad+Telangana+500072',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=97,+Balaji+Nagar+Main+Rd,+Kukatpally+Housing+Board+Colony,+Balaji+Nagar,+Kukatpally,+Hyderabad,+Telangana+500072&output=embed',
  socialLinks: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
  },
};

export function getWhatsAppEnquiryUrl(customMessage?: string) {
  const msg = customMessage || STORE_CONFIG.whatsappMessage;
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
