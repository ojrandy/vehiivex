"use client";

import { useEffect } from "react";

// Public widget key (it ships to every visitor's browser by design).
const KEY = "36d5354a4f0fe892b89045924eb15cbcb18130ba";
const WAKE = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"] as const;

type Chat = { _smartsupp?: { key: string }; smartsupp?: { (...args: unknown[]): void; _?: unknown[] } };

/** Smartsupp live chat. Its script is heavy, so it loads on the first interaction, or after 15 seconds. */
export function Smartsupp() {
  useEffect(() => {
    const w = window as unknown as Chat;
    if (w.smartsupp) return;
    const load = () => {
      stop();
      if (w.smartsupp) return;
      w._smartsupp = { key: KEY };
      const queue: unknown[] = [];
      w.smartsupp = Object.assign((...args: unknown[]) => void queue.push(args), { _: queue });
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.smartsuppchat.com/loader.js?";
      document.body.appendChild(script);
    };
    const timer = window.setTimeout(load, 15000);
    const stop = () => {
      window.clearTimeout(timer);
      WAKE.forEach((e) => window.removeEventListener(e, load));
    };
    WAKE.forEach((e) => window.addEventListener(e, load, { passive: true }));
    return stop;
  }, []);
  return null;
}
