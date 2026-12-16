import { HeroSection } from '../../components/home/HeroSection';
import { CategorySection } from '../../components/home/CategorySection';
import { BestSellingSection } from '../../components/home/BestSellingSection';
import { FreshCollectionSection } from '../../components/home/FreshCollectionSection';
import { WhyChooseSection } from '../../components/home/WhyChooseSection';
import { QualityPromiseSection } from '../../components/home/QualityPromiseSection';
import { PhotoGallerySection } from '../../components/home/PhotoGallerySection';
import { TestimonialsSection } from '../../components/home/TestimonialsSection';
import { PickupInfoSection } from '../../components/home/PickupInfoSection';
import { WhatsAppCtaSection } from '../../components/home/WhatsAppCtaSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <BestSellingSection />
      <FreshCollectionSection />
      <WhyChooseSection />
      <QualityPromiseSection />
      <PhotoGallerySection />
      <TestimonialsSection />
      <PickupInfoSection />
      <WhatsAppCtaSection />
    </>
  );
}
