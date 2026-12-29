"use client";

import { useState, type ReactNode } from "react";
import { BarChart3, Table2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type TableData = { head: string[]; rows: (string | number)[][] };

/** A dashboard card. With `table`, the reader can swap the chart for the same numbers as a table. */
export function Panel({ title, hint, actions, table, className, children }: { title: string; hint?: string; actions?: ReactNode; table?: TableData; className?: string; children: ReactNode }) {
  const [asTable, setAsTable] = useState(false);
  return (
    <section aria-label={title} className={cn("admin-panel flex min-w-0 flex-col", className)}>
      <header className="flex flex-wrap items-start gap-x-3 gap-y-2 px-5 pt-4">
        <div className="mr-auto min-w-0">
          <h2 className="admin-title text-[15px]">{title}</h2>
          {hint && <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>}
        </div>
        {actions}
        {table && (
          <button type="button" onClick={() => setAsTable((v) => !v)} aria-pressed={asTable} aria-label={asTable ? `Show ${title} as a chart` : `Show ${title} as a table`} title={asTable ? "Chart view" : "Table view"} className="admin-icon-btn">
            {asTable ? <BarChart3 className="size-4" aria-hidden /> : <Table2 className="size-4" aria-hidden />}
          </button>
        )}
      </header>
      <div className="min-h-0 flex-1 p-5 pt-3">
        {asTable && table ? (
          <div className="max-h-72 overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-xs text-muted-foreground">
                  {table.head.map((h, i) => <th key={h} scope="col" className={cn("py-1.5 font-medium", i > 0 && "text-right")}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, r) => (
                  <tr key={r} className="border-b last:border-0">
                    {row.map((cell, i) => <td key={i} className={cn("py-1.5", i > 0 && "text-right tabular-nums")}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          children
        )}
      </div>
    </section>
  );
}

export function Empty({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("grid h-60 place-items-center rounded-lg border border-dashed px-6 text-center text-sm text-muted-foreground", className)}>{children}</p>;
}
