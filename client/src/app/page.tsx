import { GoldenJourney } from "@/components/cinematic/golden-journey";
import { WritingJourney } from "@/components/cinematic/writing-journey";
import { Engineering } from "@/components/sections/engineering";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return <><GoldenJourney/><Engineering/><About/><Contact/><WritingJourney/></>;
}
