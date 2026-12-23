import { projects } from "@/lib/agentProfile";
import { projectMeta } from "@/lib/pageMeta";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectIdPage from "./ProjectIdPage";

// Pre-renders every project page at build time so crawlers get real HTML
// instead of an on-demand render, and so each slug is in the static output.
export function generateStaticParams() {
  return projects.map((p) => ({ project: p.slug }));
}

// No `dynamicParams = false`: with it, Next sends the root 404's HTML but the
// browser renders (main)/not-found.tsx inside the layout, and hydration fails.
// Unknown slugs go through notFound() in the page instead.


export async function generateMetadata({ params }: { params: Promise<{ project: string }> }): Promise<Metadata> {
  const { project } = await params;
  return projectMeta(Array.isArray(project) ? project[0] : project);
}

export default async function Page({ params }: { params: Promise<{ project: string }> }) {
  const { project } = await params;
  const slug = Array.isArray(project) ? project[0] : project;
  // Any other slug is a real 404, shown inside the site layout by
  // (main)/not-found.tsx, rather than an empty page that redirects.
  if (!projects.some((p) => p.slug === slug)) notFound();
  return <ProjectIdPage url={slug} />;
}
