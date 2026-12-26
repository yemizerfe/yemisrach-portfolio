import { ProjectFilm } from "@/components/cinematic/project-film";
import type { Metadata } from "next";

import { notFound } from "next/navigation";





import {
  getProjectBySlug,
  projects,
} from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

/** Every case study is statically generated at build time. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  const title = `${project.name} — ${project.category}`;
  const path = `/projects/${project.slug}`;

  return {
    title,
    description: project.tagline,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title,
      description: project.tagline,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.tagline,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectFilm project={project}/>;
}
