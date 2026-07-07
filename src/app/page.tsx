import { Hero } from "@/components/sections/Hero";
import { TrustHighlights } from "@/components/sections/TrustHighlights";
import { PlansPreview } from "@/components/sections/PlansPreview";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { MissionVisionGoal } from "@/components/sections/MissionVisionGoal";
import { GalleryEventsPreview } from "@/components/sections/GalleryEventsPreview";
import { ContactCta } from "@/components/sections/ContactCta";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustHighlights />
      <PlansPreview />
      <HowItWorks />
      <MissionVisionGoal />
      <GalleryEventsPreview />
      <ContactCta />
    </main>
  );
}
