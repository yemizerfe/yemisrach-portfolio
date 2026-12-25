import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Engineering } from "@/components/sections/engineering";
import { Hero } from "@/components/sections/hero";
import { SelectedProjects } from "@/components/sections/selected-projects";
import { SkillsConstellation } from "@/components/cinematic/skills-constellation";
import { ExperienceTimeline } from "@/components/cinematic/experience-timeline";
import { EducationTower } from "@/components/cinematic/education-tower";
import { FinalPortal } from "@/components/cinematic/final-portal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedProjects />
      <Engineering />
      <SkillsConstellation />
      <About />
      <ExperienceTimeline />
      <EducationTower />
      <Contact />
      <FinalPortal />
    </>
  );
}