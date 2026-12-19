"use client";

import { useRef, useState } from "react";
import { site } from "@/content/site";
import { copyText } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/** The email as a mailto link, plus a small Copy button whose label confirms the copy. */
export default function CopyEmail({ className, large = false }: { className?: string; large?: boolean }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const copy = async () => {
    if (!(await copyText(site.email))) return;
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-x-4 gap-y-1", className)}>
      <a
        href={`mailto:${site.email}`}
        className={cn(
          "break-all text-ink underline decoration-accent decoration-1 underline-offset-[0.2em] transition-colors hover:text-accent",
          large ? "text-[clamp(1.4rem,3.2vw,2rem)] font-medium tracking-[-0.015em]" : "",
        )}
      >
        {site.email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="text-[14px] text-muted transition-colors hover:text-accent"
      >
        {copied ? "Copied" : "Copy"}
        <span className="sr-only"> email address</span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </span>
  );
}
