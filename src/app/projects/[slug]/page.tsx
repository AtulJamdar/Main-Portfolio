import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, displayHost, getProject } from "@/content/projects";
import { listNames } from "@/content/stack";
import Shot from "@/components/work/Shot";
import { pad } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.title} — ${p.subtitle}`, description: p.summary, images: [{ url: p.image }] },
  };
}

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = PROJECTS.indexOf(project);
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const links = [
    project.links.live && { href: project.links.live, label: displayHost(project.links.live) },
    project.links.repo && { href: project.links.repo, label: "Source on GitHub" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <article>
      <header className="shell pt-12 md:pt-20">
        <p className="enter text-[15px]">
          <Link href="/projects" className="link text-muted">
            <span className="arrow arrow-back">←</span> Work
          </Link>
        </p>
        <h1
          className="enter mt-8 text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.025em]"
          style={delay(1)}
        >
          {project.title}
        </h1>
        <p className="enter mt-3 max-w-[36rem] text-[19px] leading-snug text-muted" style={delay(2)}>
          {project.subtitle}
        </p>

        <dl
          className="enter mt-10 grid gap-x-10 gap-y-5 border-t border-rule pt-6 text-[15px] sm:grid-cols-3"
          style={delay(3)}
        >
          <div>
            <dt className="text-[14px] text-muted">Type</dt>
            <dd className="mt-1 text-ink">{project.type}</dd>
          </div>
          <div>
            <dt className="text-[14px] text-muted">Built with</dt>
            <dd className="mt-1 text-ink">{listNames(project.stack)}</dd>
          </div>
          <div>
            <dt className="text-[14px] text-muted">Links</dt>
            <dd className="mt-1 space-y-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link block w-fit break-all text-ink"
                >
                  {l.label} <span className="arrow arrow-ne">↗</span>
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </header>

      <div className="shell enter mt-12 md:mt-16" style={delay(4)}>
        <Shot
          src={project.image}
          alt={`${project.title}, home page`}
          sizes="(max-width: 1100px) 92vw, 1008px"
          priority
          tint={project.accent}
        />
      </div>

      <div className="shell mt-16 md:mt-24">
        <div className="grid gap-6 border-t border-rule pt-6 md:grid-cols-[11rem_1fr] md:gap-10">
          <h2 className="text-[15px] font-semibold">Overview</h2>
          <div className="max-w-[40rem]">
            <p className="text-[19px] leading-relaxed text-ink">{project.description}</p>
            {project.award && (
              <p className="mt-6 border-l-2 border-accent pl-4 text-[15px] text-ink">
                {project.award} (MindSweeper event).
              </p>
            )}
          </div>
        </div>

        <div className="mt-16 grid gap-6 border-t border-rule pt-6 md:mt-20 md:grid-cols-[11rem_1fr] md:gap-10">
          <h2 className="text-[15px] font-semibold">What I built</h2>
          <ol className="max-w-[40rem]">
            {project.features.map((f, i) => (
              <li key={f} className="grid grid-cols-[2.25rem_1fr] border-b border-rule py-3.5 text-[16px] last:border-b-0">
                <span className="num text-[14px] text-muted">{pad(i + 1)}</span>
                <span>{f}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <nav aria-label="More projects" className="shell mt-24 md:mt-32">
        <div className="grid gap-6 border-t border-rule pt-6 sm:grid-cols-2">
          <Link href={`/projects/${prev.slug}`} className="group">
            <span className="text-[14px] text-muted">Previous</span>
            <span className="mt-1 block text-[19px] font-semibold text-ink transition-colors group-hover:text-accent">
              <span className="arrow arrow-back">←</span> {prev.title}
            </span>
          </Link>
          <Link href={`/projects/${next.slug}`} className="group sm:text-right">
            <span className="text-[14px] text-muted">Next</span>
            <span className="mt-1 block text-[19px] font-semibold text-ink transition-colors group-hover:text-accent">
              {next.title} <span className="arrow">→</span>
            </span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
