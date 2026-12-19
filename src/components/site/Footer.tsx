import { site } from "@/content/site";
import LocalTime from "./LocalTime";

export default function Footer() {
  return (
    <footer className="shell mt-28 md:mt-40">
      <div className="flex flex-col gap-6 border-t border-rule py-8 text-[14px] text-muted md:flex-row md:items-baseline md:justify-between">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a href={`mailto:${site.email}`} className="link">
              Email
            </a>
          </li>
          <li>
            <a href={site.socials.github} className="link" rel="noopener noreferrer" target="_blank">
              GitHub
            </a>
          </li>
          <li>
            <a href={site.socials.linkedin} className="link" rel="noopener noreferrer" target="_blank">
              LinkedIn
            </a>
          </li>
        </ul>
        <p>
          {site.location.city}, {site.location.country} · <LocalTime /> local time
        </p>
        <p className="flex gap-6">
          <span className="num">© {new Date().getFullYear()} {site.name}</span>
          <a href="#top" className="link">
            Back to top
          </a>
        </p>
      </div>
    </footer>
  );
}
