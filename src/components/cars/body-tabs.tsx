"use client";

import { useState } from "react";

/** Pill row that switches between pre-rendered panels (body styles). */
export function BodyTabs({ tabs }: { tabs: { label: string; content: React.ReactNode }[] }) {
  const [active, setActive] = useState(0);
  return (
    <>
      <div role="tablist" aria-label="Body style" className="rail mt-5 flex gap-2.5 overflow-x-auto pb-1">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            id={`body-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`body-panel-${i}`}
            onClick={() => setActive(i)}
            className={`h-10 shrink-0 rounded-full border border-dark px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red ${i === active ? "bg-paper text-dark" : "bg-dark text-paper hover:bg-brand-red"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.label} role="tabpanel" id={`body-panel-${i}`} aria-labelledby={`body-tab-${i}`} hidden={i !== active}>
          {t.content}
        </div>
      ))}
    </>
  );
}
