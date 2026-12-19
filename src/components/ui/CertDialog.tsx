"use client";

import Image from "next/image";
import { useRef } from "react";

/** Certificate thumbnail; opens the full image in a native <dialog> (Esc and backdrop click close it). */
export default function CertDialog({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="pan group block w-full text-left"
        aria-label={`View certificate: ${title}`}
      >
        <span className="relative block aspect-[4/3] overflow-hidden rounded-[8px] border border-rule bg-paper-2 transition-colors group-hover:border-rule-strong">
          <Image src={src} alt="" fill sizes="(max-width: 640px) 92vw, 20rem" className="object-contain p-3" />
        </span>
      </button>
      <dialog
        ref={ref}
        aria-label={`${title} certificate`}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
        className="m-auto w-[min(60rem,94vw)] bg-transparent p-0 backdrop:bg-ink/70"
      >
        <div className="rounded-[10px] bg-paper p-4">
          <div className="relative aspect-[4/3] w-full">
            <Image src={src} alt={`${title} certificate`} fill sizes="94vw" className="object-contain" />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-4 text-[15px]">
            <span className="text-ink">{title}</span>
            <button type="button" onClick={() => ref.current?.close()} className="link text-muted" autoFocus>
              Close
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
