import Hero from "@/components/home/hero";
import ServicesOverview from "@/components/home/services-overview";
import AboutTeaser from "@/components/home/about-teaser";
import Stats from "@/components/home/stats";
import GalleryTeaser from "@/components/home/gallery-teaser";
import Testimonials from "@/components/home/testimonials";
import VisitInfo from "@/components/home/visit-info";
import BrandStrip from "@/components/home/brand-strip";
import Faq from "@/components/faq";
import CTA from "@/components/home/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <AboutTeaser />
      <Stats />
      <GalleryTeaser />
      <Testimonials />
      <BrandStrip />
      <VisitInfo />
      <Faq />
      <CTA />
    </>
  );
}
