import { HeroSection } from "../components/HeroSection";
import { WhyChooseSection } from "../components/WhyChooseSection";
import { SustainableSuccessSection } from "../components/SustainableSuccessSection";
import { MissionSection } from "../components/MissionSection";
import { TopPerformingGroupsSection } from "../components/TopPerformingGroupsSection";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { FooterSection } from "../components/FooterSection";

export function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <WhyChooseSection />
      <SustainableSuccessSection />
      <MissionSection />
      <TopPerformingGroupsSection />
      <TestimonialsSection />
      <FooterSection />
    </div>
  );
}