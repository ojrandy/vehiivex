"use client";

import { useEffect } from "react";

/** `data-reveal="left|right|up|down|zoom"` picks a direction; the rest is picked from where the element sits. */
const TARGETS = "[data-reveal], h2, ul.grid > li, .rail > li, figure, .rich > *";
const FROM: Record<string, Keyframe> = {
  left: { opacity: 0, translate: "-64px 0" },
  right: { opacity: 0, translate: "64px 0" },
  up: { opacity: 0, translate: "0 48px" }, // rises from the bottom
  down: { opacity: 0, translate: "0 -48px" }, // drops from the top
  zoom: { opacity: 0, scale: "0.92" },
};

function direction(el: HTMLElement) {
  if (el.dataset.reveal && el.dataset.reveal in FROM) return el.dataset.reveal;
  if (el.tagName === "H2") return "left";
  if (el.tagName !== "LI") return "up";
  const { left, width } = el.getBoundingClientRect();
  const middle = (left + width / 2) / window.innerWidth;
  return middle < 0.34 ? "left" : middle > 0.66 ? "right" : "up";
}

/**
 * Entrance animations on scroll. Uses paused Web Animations, so the markup is never changed, nothing is hidden
 * without JavaScript and elements already on screen are left alone.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new WeakSet<Element>();
    const waiting = new Map<Element, Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          waiting.get(e.target)?.play();
          waiting.delete(e.target);
          observer.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );

    const scan = () => {
      for (const el of document.querySelectorAll<HTMLElement>(`#main :is(${TARGETS}), footer [data-reveal]`)) {
        if (seen.has(el) || el.parentElement?.closest(TARGETS)) continue;
        seen.add(el);
        const box = el.getBoundingClientRect();
        if (box.top < window.innerHeight && box.bottom > 0 && box.left < window.innerWidth) continue;
        const index = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        const animation = el.animate([FROM[direction(el)], { opacity: 1, translate: "0 0", scale: "1" }], {
          duration: 800,
          delay: (index % 4) * 90,
          easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
          fill: "backwards",
        });
        animation.pause();
        waiting.set(el, animation);
        observer.observe(el);
      }
    };

    // Not needed for the first paint: wait until the browser is idle.
    const idle = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 200));

    // new content: client navigation, streamed results, switched tabs
    let frame = 0;
    const changes = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    let gone = false;
    idle(() => {
      if (gone) return;
      changes.observe(document.body, { childList: true, subtree: true });
      frame = requestAnimationFrame(scan);
    });

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      changes.disconnect();
      observer.disconnect();
      for (const animation of waiting.values()) animation.cancel();
    };
  }, []);
  return null;
}
