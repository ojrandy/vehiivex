"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const button = "flex size-10 items-center justify-center rounded-full border border-line bg-paper text-dark hover:border-dark focus-visible:outline-2 focus-visible:outline-brand-red";

/** Swipeable row of cards with previous / next buttons. */
export function CarRail({ children, label }: { children: React.ReactNode; label: string }) {
  const list = useRef<HTMLUListElement>(null);
  const [{ page, pages }, setState] = useState({ page: 0, pages: 1 });
  const measure = () => {
    const el = list.current;
    if (!el) return;
    const count = Math.max(1, Math.ceil((el.scrollWidth - 4) / el.clientWidth));
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setState({ page: end ? count - 1 : Math.round(el.scrollLeft / el.clientWidth), pages: count });
  };
  useEffect(() => {
    const observer = new ResizeObserver(measure);
    if (list.current) observer.observe(list.current);
    return () => observer.disconnect();
  }, []);
  const move = (dir: number) => list.current?.scrollBy({ left: dir * list.current.clientWidth, behavior: "smooth" });
  return (
    <div>
      <ul ref={list} onScroll={measure} aria-label={label} className="rail flex gap-4 overflow-x-auto pb-2 *:w-[82%] *:shrink-0 sm:*:w-[calc(50%-8px)] lg:*:w-[calc(25%-12px)]">
        {children}
      </ul>
      {pages > 1 && (
        <div className="mt-4 grid grid-cols-[40px_1fr_40px] items-center gap-2">
          <button type="button" onClick={() => move(-1)} aria-label={`Previous: ${label}`} className={`${button} ${page === 0 ? "invisible" : ""}`}>
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <div aria-hidden="true" className="slant mx-auto flex h-[18px] items-center gap-1.5 bg-line px-6">
            {Array.from({ length: pages }, (_, i) => (
              <span key={i} className={`size-2 rounded-full ${i === page ? "bg-brand-red" : "bg-paper"}`} />
            ))}
          </div>
          <button type="button" onClick={() => move(1)} aria-label={`Next: ${label}`} className={`${button} ${page === pages - 1 ? "invisible" : ""}`}>
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
