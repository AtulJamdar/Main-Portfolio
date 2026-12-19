import type { Metadata } from "next";
import { PROJECTS } from "@/content/projects";
import WorkIndex from "@/components/work/WorkIndex";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects by Atul Jamdar: SaaS platforms, business websites and developer tools built with React, Node.js and Next.js.",
  alternates: { canonical: "/projects" },
};

export default function WorkPage() {
  return (
    <div className="shell pt-14 md:pt-24">
      <h1 className="enter text-[clamp(2rem,4.2vw,3rem)] font-medium leading-[1.12] tracking-[-0.022em]">Work</h1>
      <p className="enter mt-4 max-w-[36rem] text-[18px] leading-relaxed" style={{ "--i": 1 } as React.CSSProperties}>
        {PROJECTS.length} projects, from multi-tenant SaaS to websites for local businesses. Each one links to a short
        write-up.
      </p>
      <div className="mt-14 md:mt-20">
        <WorkIndex />
      </div>
    </div>
  );
}
