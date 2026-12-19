import Link from "next/link";
import type { Project } from "@/content/projects";
import Shot from "./Shot";

export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <Link href={`/projects/${project.slug}`} className="pan group block">
      <Shot
        src={project.image}
        alt={`${project.title} screenshot`}
        sizes="(max-width: 768px) 92vw, 26rem"
        priority={priority}
        className="group-hover:border-rule-strong"
      />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-[17px] font-semibold leading-snug transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        <span className="shrink-0 text-[14px] text-muted">{project.type}</span>
      </div>
      <p className="mt-1 text-[15px] leading-relaxed text-muted">{project.summary}</p>
      {project.award && <p className="mt-2 text-[14px] text-ink">{project.award}</p>}
    </Link>
  );
}
