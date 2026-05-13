import { HeroSection } from "@/components/home/HeroSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { FeaturesBar } from "@/components/home/FeaturesBar";
import { Testimonials } from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesBar />
      <FeaturedProducts />
      <CategoryGrid />
      <Testimonials />
    </>
  );
}
