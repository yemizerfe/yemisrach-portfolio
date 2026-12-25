import { SceneHero } from "@/components/sections/scene-hero";
import { SceneProjects } from "@/components/sections/scene-projects";
import { SceneAbout } from "@/components/sections/scene-about";
import { SceneSkills } from "@/components/sections/scene-skills";
import { SceneContact } from "@/components/sections/scene-contact";
import { ExperienceTimeline } from "@/components/cinematic/experience-timeline";
import { EducationTower } from "@/components/cinematic/education-tower";

export default function HomePage() {
  return (
    <>
      <SceneHero />
      <SceneProjects />
      <SceneAbout />
      <ExperienceTimeline />
      <EducationTower />
      <SceneSkills />
      <SceneContact />
    </>
  );
}