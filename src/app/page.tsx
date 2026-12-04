import { getHomeContent, getMedia } from "@/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { AllServices } from "@/components/home/AllServices";
import { BusinessSection } from "@/components/home/BusinessSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { QuoteSection } from "@/components/home/QuoteSection";

const home = getHomeContent();
const heroPhoto = getMedia(home.hero.image);

export const metadata = buildMetadata({
  title: home.seo.title,
  description: home.seo.description,
  path: "/",
  absoluteTitle: true,
  image: { url: heroPhoto.src, width: heroPhoto.width, height: heroPhoto.height, alt: heroPhoto.alt },
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <FeaturedServices />
      <AllServices />
      <BusinessSection />
      <ProcessSection />
      <QuoteSection />
    </>
  );
}
