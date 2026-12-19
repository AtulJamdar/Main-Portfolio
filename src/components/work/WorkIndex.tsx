"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PROJECTS, PROJECT_CATEGORIES } from "@/content/projects";
import { listNames } from "@/content/stack";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/**
 * Projects grouped by category. On a mouse/trackpad, a small screenshot trails the
 * cursor while a row is hovered (rAF lerp, no React state per frame).
 */
export default function WorkIndex() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const preview = fine && !reduced;

  const [active, setActive] = useState<string | null>(null);
  const [armed, setArmed] = useState(false); // mount preview images on first hover
  const boxRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  useEffect(() => {
    if (!active || !preview) return;
    const tick = () => {
      const p = pos.current;
      const t = target.current;
      p.x += (t.x - p.x) * 0.16;
      p.y += (t.y - p.y) * 0.16;
      if (boxRef.current) boxRef.current.style.transform = `translate3d(${p.x + 24}px, ${p.y - 100}px, 0)`;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [active, preview]);

  const onMove = (e: React.PointerEvent) => {
    target.current = { x: e.clientX, y: e.clientY };
  };
  const onEnter = (slug: string, e: React.PointerEvent) => {
    if (!preview) return;
    if (!active) pos.current = { x: e.clientX, y: e.clientY }; // start under the cursor
    target.current = { x: e.clientX, y: e.clientY };
    setArmed(true);
    setActive(slug);
  };

  return (
    <div onPointerMove={preview ? onMove : undefined} onPointerLeave={() => setActive(null)}>
      {PROJECT_CATEGORIES.map((cat, ci) => {
        const items = PROJECTS.filter((p) => p.category === cat.id);
        return (
          <section
            key={cat.id}
            aria-labelledby={`cat-${cat.id}`}
            className="enter mt-14 first:mt-0"
            style={{ "--i": ci + 2 } as React.CSSProperties}
          >
            <h2 id={`cat-${cat.id}`} className="text-[14px] font-normal text-muted">
              {cat.label}
            </h2>
            <ul className="mt-3 border-t border-rule [&:has(a:hover)_a:not(:hover)]:opacity-45">
              {items.map((p) => (
                <li key={p.slug} className="border-b border-rule">
                  <Link
                    href={`/projects/${p.slug}`}
                    onPointerEnter={(e) => onEnter(p.slug, e)}
                    onFocus={() => setActive(null)}
                    className="group grid grid-cols-[4.5rem_1fr] items-center gap-4 py-4 transition-opacity duration-300 md:grid-cols-[1fr_12rem_17rem_1.5rem] md:gap-6 md:py-5"
                  >
                    <span className="relative aspect-[16/10] overflow-hidden rounded-[6px] border border-rule bg-paper-2 md:hidden">
                      <Image src={p.image} alt="" fill sizes="72px" className="object-cover object-top" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[19px] font-semibold leading-snug text-ink transition-colors group-hover:text-accent md:text-[21px]">
                        {p.title}
                      </span>
                      <span className="block text-[14px] text-muted md:hidden">{p.type}</span>
                    </span>
                    <span className="hidden text-[15px] text-ink-2 md:block">{p.type}</span>
                    <span className="hidden text-[14px] text-muted md:block">{listNames(p.stack.slice(0, 3))}</span>
                    <span aria-hidden className="arrow hidden text-muted group-hover:text-accent md:block">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {preview && armed && (
        <div
          ref={boxRef}
          aria-hidden
          className={cn(
            "pointer-events-none fixed left-0 top-0 z-40 w-80 transition-opacity duration-200",
            active ? "opacity-100" : "opacity-0",
          )}
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] border border-rule bg-paper-2 shadow-[0_18px_40px_-18px_rgba(21,21,20,0.35)]">
            {PROJECTS.map((p) => (
              <Image
                key={p.slug}
                src={p.image}
                alt=""
                fill
                sizes="320px"
                className={cn(
                  "object-cover object-top transition-opacity duration-200",
                  active === p.slug ? "opacity-100" : "opacity-0",
                )}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
