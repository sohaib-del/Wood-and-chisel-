import { HeroBanner } from "@/components/HeroBanner";
import { CategoryGrid } from "@/components/CategoryGrid";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { PhilosophySection } from "@/components/PhilosophySection";
import { ProtocolSection } from "@/components/ProtocolSection";
import { StatsBar } from "@/components/StatsBar";
import { Testimonials } from "@/components/Testimonials";
import { MapSection } from "@/components/MapSection";

export default function Home() {
  return (
    <>
      <HeroBanner />
      <CategoryGrid />
      <FeaturedProducts />
      <PhilosophySection />
      <ProtocolSection />
      <StatsBar />
      <Testimonials />
      <MapSection />
    </>
  );
}
