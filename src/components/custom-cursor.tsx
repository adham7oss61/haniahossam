"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [point, setPoint] = useState({ x: -80, y: -80 });

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) return;

    const onMove = (event: PointerEvent) => {
      setPoint({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[80] hidden size-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-black bg-[var(--yellow)] mix-blend-multiply transition-transform duration-75 lg:block"
      style={{ transform: `translate(${point.x}px, ${point.y}px)` }}
    />
  );
}
