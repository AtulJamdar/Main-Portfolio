import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="shell pt-14 md:pt-24">
      <h1 className="enter text-[clamp(2rem,4.2vw,3rem)] font-medium leading-[1.12] tracking-[-0.022em]">
        Page not found.
      </h1>
      <p className="enter mt-4 max-w-[32rem] text-[18px] leading-relaxed" style={{ "--i": 1 } as React.CSSProperties}>
        The link may be old, or the page has moved. Everything I&apos;ve built is on the work page.
      </p>
      <p className="enter mt-8 flex gap-6 text-[15px]" style={{ "--i": 2 } as React.CSSProperties}>
        <Link href="/" className="link text-ink">
          Go home <span className="arrow">→</span>
        </Link>
        <Link href="/projects" className="link text-ink">
          See the work <span className="arrow">→</span>
        </Link>
      </p>
    </div>
  );
}
