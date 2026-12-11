"use client";

import React, { useRef, useState, useEffect } from "react";
import { Cloud } from "react-icon-cloud";

export interface DynamicCloudProps {
  images?: string[];
  options?: any;
}

export const cloudProps = {
  containerProps: {
    style: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      height: "100%",
    },
  },
  options: {
    reverse: true,
    depth: 1,
    wheelZoom: false,
    imageScale: 2,
    activeCursor: "default",
    tooltip: "native",
    initial: [0.1, -0.1],
    clickToFront: 500,
    tooltipDelay: 0,
    outlineColour: "#0000",
    maxSpeed: 0.04,
    minSpeed: 0.02,
  },
};

export function IconCloud({ images, options }: DynamicCloudProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    // Mount the cloud ONCE, shortly before it scrolls into view, and keep it.
    // Before: it was unmounted/re-created every time it left/entered the
    // viewport, rebuilding the canvas + re-decoding 18 icons mid-scroll (jank).
    // The start is deferred to an idle moment so it never competes with the
    // hero animations and hydration on first load.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = () => setIsVisible(true);
        if ("requestIdleCallback" in window) {
          idleId = window.requestIdleCallback(start, { timeout: 800 });
        } else {
          timeoutId = setTimeout(start, 200);
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, []);

  const mergedOptions = { ...cloudProps.options, ...options };

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center">
      {isVisible ? (
        <Cloud {...cloudProps} options={mergedOptions}>
          {images?.map((image, index) => (
            <a key={index} href="#" onClick={(e) => e.preventDefault()}>
              <img src={image} alt="icon" width={42} height={42} />
            </a>
          ))}
        </Cloud>
      ) : (
        <div className="w-48 h-48 rounded-full bg-zinc-800/40" />
      )}
    </div>
  );
}
