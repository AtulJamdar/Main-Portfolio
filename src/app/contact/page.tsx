import type { Metadata } from "next";
import { site } from "@/content/site";
import CopyEmail from "@/components/ui/CopyEmail";
import ContactForm from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} about a project, a role or a technical audit. Replies within ${site.responseTime}.`,
  alternates: { canonical: "/contact" },
};

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function ContactPage() {
  return (
    <div className="shell grid gap-14 pt-14 md:grid-cols-[1fr_1.15fr] md:gap-16 md:pt-24">
      <div>
        <h1 className="enter text-[clamp(2rem,4.2vw,3rem)] font-medium leading-[1.12] tracking-[-0.022em]">Contact</h1>
        <p className="enter mt-6 max-w-[30rem] text-[18px] leading-relaxed" style={delay(1)}>
          Tell me about a project, a role, or something you&apos;d like a second opinion on. Email is quickest.
        </p>
        <div className="enter mt-8" style={delay(2)}>
          <CopyEmail large />
        </div>
        <ul className="enter mt-8 space-y-1 text-[15px]" style={delay(3)}>
          <li>
            <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="link text-ink">
              LinkedIn <span className="arrow arrow-ne">↗</span>
            </a>
          </li>
          <li>
            <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="link text-ink">
              GitHub <span className="arrow arrow-ne">↗</span>
            </a>
          </li>
        </ul>
        <p className="enter mt-8 text-[15px] text-muted" style={delay(4)}>
          Based in {site.location.city}, {site.location.country}. I reply within {site.responseTime}.
        </p>
      </div>
      <div className="enter md:pt-3" style={delay(3)}>
        <ContactForm />
      </div>
    </div>
  );
}
