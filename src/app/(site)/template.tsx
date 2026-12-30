"use client";

import { useEffect, useState } from "react";

let visited = false;

/** Re-mounts on navigation, so every page after the first fades in. The first one paints at once. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [fade] = useState(() => visited);
  useEffect(() => {
    visited = true;
  }, []);
  return <div className={fade ? "page-in" : undefined}>{children}</div>;
}
