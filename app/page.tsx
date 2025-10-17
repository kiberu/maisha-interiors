import { HeroSection } from "@/components/sections/HeroSection";
import { CategoriesSection } from "@/components/sections/CategoriesSection";
import { BedCollectionSection } from "@/components/sections/BedCollectionSection";
import { NewArrivalsSection } from "@/components/sections/NewArrivalsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      {/* <FeaturesSection bgColor="white" /> */}
      <CategoriesSection />
      <BedCollectionSection />
      <NewArrivalsSection />
      <AboutSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
