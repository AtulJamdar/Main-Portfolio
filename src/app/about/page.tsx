import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/content/site";
import { CRAVITA, CURRENT, TRACKS } from "@/content/experience";
import { SERVICES, SERVICES_INTRO } from "@/content/services";
import { ACHIEVEMENT, CERTIFICATIONS } from "@/content/achievements";
import { STACK_GROUPS, TOOLBOX, getTech, listNames } from "@/content/stack";
import Section from "@/components/ui/Section";
import CertDialog from "@/components/ui/CertDialog";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} is a full-stack developer in ${site.location.city}. Experience, services, tools and recognition.`,
  alternates: { canonical: "/about" },
};

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function AboutPage() {
  return (
    <>
      <div className="shell grid gap-12 pt-14 md:grid-cols-[1fr_18rem] md:gap-16 md:pt-24 lg:grid-cols-[1fr_22rem]">
        <div>
          <h1 className="enter text-[clamp(2rem,4.2vw,3rem)] font-medium leading-[1.12] tracking-[-0.022em]">About</h1>
          <div className="mt-8 max-w-[38rem] space-y-5 text-[18px] leading-relaxed">
            {site.bio.map((p, i) => (
              <p key={i} className="enter" style={delay(i + 1)}>
                {p}
              </p>
            ))}
            <p className="enter text-muted" style={delay(4)}>
              {site.outsideWork}
            </p>
          </div>
        </div>
        <div className="enter md:pt-2" style={delay(2)}>
          <div className="relative aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-[10px] bg-paper-2">
            <Image
              src="/atul-jamdar.webp"
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(max-width: 768px) 92vw, 22rem"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <Section id="experience" title="Experience">
        <ol className="space-y-14">
          <li className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <p className="num text-[14px] text-muted sm:pt-0.5">{CURRENT.period}</p>
            <h3 className="text-[17px] font-semibold">
              {CURRENT.role} <span className="font-normal text-muted">· {CURRENT.company}</span>
            </h3>
          </li>
          <li className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <p className="num text-[14px] text-muted sm:pt-0.5">{CRAVITA.period}</p>
            <div className="max-w-[40rem]">
              <h3 className="text-[17px] font-semibold">
                {CRAVITA.role} <span className="font-normal text-muted">· {CRAVITA.company}</span>
              </h3>
              <p className="text-[14px] text-muted">{CRAVITA.location}</p>
              <p className="mt-3 text-[16px] leading-relaxed">{CRAVITA.overview}</p>

              <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-rule py-5">
                {CRAVITA.metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="sr-only">{m.label}</dt>
                    <dd>
                      <span className="block text-[clamp(1.5rem,3vw,2rem)] font-medium tracking-[-0.02em] text-ink">
                        {m.value}
                      </span>
                      <span className="mt-1 block text-[13px] leading-snug text-muted">{m.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-6 space-y-3 text-[16px] leading-relaxed">
                {CRAVITA.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3">
                    <span aria-hidden className="text-muted">–</span>
                    {r}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[14px] text-muted">Worked with {listNames(CRAVITA.tech)}.</p>
            </div>
          </li>

          {TRACKS.map((t) => (
            <li key={t.id} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
              <p className="num text-[14px] text-muted sm:pt-0.5">{t.period}</p>
              <div className="max-w-[40rem]">
                <h3 className="text-[17px] font-semibold">
                  {t.title} <span className="font-normal text-muted">· {t.org}</span>
                </h3>
                <p className="mt-3 text-[16px] leading-relaxed">{t.text}</p>
                <ul className="mt-4 space-y-3 text-[16px] leading-relaxed">
                  {t.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span aria-hidden className="text-muted">–</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="services" title="How I can help" aside={SERVICES_INTRO}>
        <ul className="border-t border-rule md:border-t-0">
          {SERVICES.map((s) => (
            <li
              key={s.title}
              className="grid gap-1 border-b border-rule py-5 first:pt-5 md:grid-cols-[13rem_1fr] md:gap-6 md:first:pt-0"
            >
              <h3 className="text-[17px] font-semibold">{s.title}</h3>
              <div>
                <p className="text-[16px] leading-relaxed">{s.line}</p>
                <p className="mt-1 text-[14px] text-muted">{s.specs.join(", ")}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="tools" title="Tools">
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {STACK_GROUPS.map((g) => (
            <div key={g.id}>
              <dt className="text-[14px] text-muted">{g.label}</dt>
              <dd className="mt-1 text-[16px] leading-relaxed text-ink">
                {TOOLBOX[g.id].map((id) => getTech(id).name).join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="recognition" title="Recognition">
        <div className="grid gap-8 sm:grid-cols-[16rem_1fr]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[10px] border border-rule bg-paper-2">
            <Image
              src={ACHIEVEMENT.image}
              alt={ACHIEVEMENT.imageAlt}
              fill
              sizes="(max-width: 640px) 92vw, 16rem"
              className="object-cover"
            />
          </div>
          <div className="max-w-[34rem]">
            <h3 className="text-[17px] font-semibold">{ACHIEVEMENT.title}</h3>
            <p className="text-[14px] text-muted">{ACHIEVEMENT.event}</p>
            {ACHIEVEMENT.text.map((p) => (
              <p key={p} className="mt-3 text-[16px] leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section id="certifications" title="Certifications">
        <ul className="grid gap-10 sm:grid-cols-2">
          {CERTIFICATIONS.map((c) => (
            <li key={c.title}>
              <CertDialog src={c.image} title={c.title} />
              <h3 className="mt-4 text-[17px] font-semibold">
                {c.title} <span className="font-normal text-muted">· {c.issuer}</span>
              </h3>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{c.note}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
