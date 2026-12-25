import { ArrowUpRight } from "lucide-react";

import { GitHubIcon } from "@/components/shared/github-icon";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectGrid } from "@/components/shared/project-grid";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
/**
 * Selected projects — four builds, each with its own engineering case study.
 *
 * Deliberately not a wall of every repository: four projects explained
 * properly, ordered by backend engineering value, beat twenty listed. Each
 * card leads with the backend stack, and the deeper reading lives on the case
 * study pages.
 */
export function SelectedProjects() {
  return (
    <Section id="project-index" labelledBy="projects-heading">
      <div className="flex flex-col gap-12 lg:gap-14">
        <SectionHeading
          id="projects-heading"
          index="01"
          eyebrow="Selected projects"
          title="Backend-focused systems, documented properly."
          gradient="vivid"
          description="Backend-focused applications demonstrating API design, databases, authentication, realtime communication, data processing, and system architecture."
        />

        <ProjectGrid />

        {/* The grid is a selection, not the whole account: every card links to
            its own repository, and this links to the rest of them. */}
        <div className="flex justify-center">
          <Button asChild variant="secondary" size="sm">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`More repositories on GitHub: ${siteConfig.githubHandle}`}
            >
              <GitHubIcon className="size-4" />
              More on GitHub
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
        </div>
      </div>
    </Section>
  );
}
