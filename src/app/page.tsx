import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { FEATURED_PROJECTS, PROJECTS } from "@/content/projects";
import { CRAVITA, CURRENT, TRACKS } from "@/content/experience";
import Section from "@/components/ui/Section";
import CopyEmail from "@/components/ui/CopyEmail";
import ProjectCard from "@/components/work/ProjectCard";

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Home() {
  return (
    <>
      {/* Intro */}
      <section className="shell pt-14 md:pt-24" aria-labelledby="intro-title">
        <Image
          src="/atul-jamdar.webp"
          alt={`Photo of ${site.name}`}
          width={56}
          height={56}
          priority
          className="enter h-14 w-14 rounded-full object-cover"
        />
        <h1
          id="intro-title"
          className="enter mt-8 max-w-[22ch] text-[clamp(2rem,4.2vw,3rem)] font-medium leading-[1.12] tracking-[-0.022em]"
          style={delay(1)}
        >
          {site.headline}
        </h1>
        <p className="enter mt-6 max-w-[38rem] text-[18px] leading-relaxed md:text-[19px]" style={delay(2)}>
          {site.intro}
        </p>
        <p className="enter mt-6 text-[15px]" style={delay(3)}>
          <span className="text-accent">{site.availability}</span>{" "}
          <span className="text-muted">{site.currently}</span>
        </p>
        <ul className="enter mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]" style={delay(4)}>
          <li>
            <a href={`mailto:${site.email}`} className="link-under">
              Email
            </a>
          </li>
          <li>
            <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="link-under">
              GitHub
            </a>
          </li>
          <li>
            <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="link-under">
              LinkedIn
            </a>
          </li>
        </ul>
      </section>

      <Section
        id="work"
        title="Selected work"
        aside={`${FEATURED_PROJECTS.length} of ${PROJECTS.length} projects`}
        index={5}
      >
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {FEATURED_PROJECTS.map((p, i) => (
            <ProjectCard key={p.slug} project={p} priority={i < 2} />
          ))}
        </div>
        <p className="mt-12 text-[15px]">
          <Link href="/projects" className="link text-ink">
            All projects ({PROJECTS.length}) <span className="arrow">→</span>
          </Link>
        </p>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="space-y-10">
          <li className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <p className="num text-[14px] text-muted sm:pt-0.5">{CURRENT.period}</p>
            <h3 className="text-[17px] font-semibold">
              {CURRENT.role} <span className="font-normal text-muted">· {CURRENT.company}</span>
            </h3>
          </li>
          <li className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <p className="num text-[14px] text-muted sm:pt-0.5">{CRAVITA.period}</p>
            <div>
              <h3 className="text-[17px] font-semibold">
                {CRAVITA.role} <span className="font-normal text-muted">· {CRAVITA.company}</span>
              </h3>
              <p className="mt-1 text-[15px] text-muted">{CRAVITA.summary}</p>
              <ul className="mt-3 space-y-1.5 text-[15px]">
                {CRAVITA.results.map((r) => (
                  <li key={r} className="flex gap-3">
                    <span aria-hidden className="text-muted">–</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </li>
          {TRACKS.map((t) => (
            <li key={t.id} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
              <p className="num text-[14px] text-muted sm:pt-0.5">{t.period}</p>
              <div>
                <h3 className="text-[17px] font-semibold">
                  {t.title} <span className="font-normal text-muted">· {t.org}</span>
                </h3>
                <p className="mt-1 text-[15px] text-muted">{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-[15px]">
          <Link href="/about#experience" className="link text-ink">
            More on the about page <span className="arrow">→</span>
          </Link>
        </p>
      </Section>

      <Section id="contact" title="Contact">
        <p className="text-[clamp(1.4rem,2.6vw,1.75rem)] font-medium leading-snug tracking-[-0.015em] text-ink">
          Have a project in mind?
        </p>
        <CopyEmail large className="mt-4" />
        <p className="mt-4 text-[15px] text-muted">
          I usually reply within {site.responseTime}. Or use the{" "}
          <Link href="/contact" className="link-under">
            contact form
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
