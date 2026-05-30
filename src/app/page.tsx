import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { OccasionsPreview } from "@/components/sections/OccasionsPreview";
import { FleetPreview } from "@/components/sections/FleetPreview";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <OccasionsPreview />
      <FleetPreview />
      <HowItWorks />
      <Testimonials />
      <ClosingCTA />
    </>
  );
}
