import { SentenceHero } from "@/features/home/SentenceHero";
import { SportsRow } from "@/features/home/SportsRow";
import { OpenSlots } from "@/features/home/OpenSlots";
import { HowItWorks } from "@/features/home/HowItWorks";
import { FeaturedTurfs } from "@/features/home/FeaturedTurfs";
import { ForOwners } from "@/features/home/ForOwners";
import { Reviews } from "@/features/home/Reviews";
import { Faq } from "@/features/home/Faq";

export default function HomePage() {
  return (
    <>
      <SentenceHero />
      <SportsRow />
      <OpenSlots />
      <HowItWorks />
      <FeaturedTurfs />
      <ForOwners />
      <Reviews />
      <Faq />
    </>
  );
}
