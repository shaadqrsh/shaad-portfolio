"use client";
import { TransitionLink } from "@/components/PageTransition";
import { buttonVariants } from "@/components/ui/button";
import { tintHoverClass, tintTitleClass } from "@/components/ui/Card";
import { projectImg } from "@/lib/images";
import { nextProject } from "@/lib/Projects";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Appear } from "./Appear";

/** Ends a project page: one card that opens the next project, and a button back to the full list. */
const NextProject = ({ url }: { url: string }) => {
  const next = nextProject(url);
  if (!next) return null;
  return (
    <Appear className="w-full">
      <nav aria-label="More projects" className="flex items-center gap-6 max-sm:flex-col max-sm:items-stretch max-sm:gap-3">
        <TransitionLink
          href={`/projects/${next.url}`}
          className={cn(
            "group flex min-w-0 flex-1 items-center gap-5 rounded-4xl bg-shaad-200 py-6 pl-6 pr-8 text-white shadow-2xl max-sm:gap-3.5 max-sm:rounded-3xl max-sm:p-4",
            tintHoverClass
          )}
        >
          <Image
            src={projectImg(next.url, "icon")}
            alt=""
            width={176}
            height={176}
            className="size-[88px] shrink-0 rounded-3xl bg-shaad-300 object-cover max-sm:size-16 max-sm:rounded-2xl"
          />
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="font-label text-xs font-medium uppercase tracking-[0.06em] text-shaad-ink-3">Next Project</span>
            <span className={cn(tintTitleClass, "text-balance font-display text-[28px] font-bold leading-tight max-sm:text-[21px]")}>
              {next.title}
            </span>
            <span className="truncate text-shaad-ink-2 max-sm:hidden">{next.desc}</span>
          </span>
          <ArrowRight
            className="size-6 shrink-0 text-shaad-500 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden
          />
        </TransitionLink>
        <TransitionLink href="/projects" className={cn(buttonVariants({ variant: "tinted" }), "shrink-0 font-semibold")}>
          All Projects
        </TransitionLink>
      </nav>
    </Appear>
  );
};

export default NextProject;
