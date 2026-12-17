import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Generic page animation.
 * - `[data-reveal-group="load"]`: children with `data-reveal` appear on page load.
 * - `[data-reveal-group]`: children appear when the group scrolls into view.
 */
gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
  const items = group.querySelectorAll<HTMLElement>("[data-reveal]");
  if (!items.length) return;

  if (reducedMotion) {
    gsap.set(items, { opacity: 1, x: 0, y: 0 });
    return;
  }

  const onLoad = group.dataset.revealGroup === "load";
  gsap.to(items, {
    opacity: 1,
    x: 0,
    y: 0,
    duration: onLoad ? 0.55 : 0.45,
    stagger: onLoad ? 0.1 : 0.08,
    ease: "power2.out",
    delay: onLoad ? 0.15 : 0,
    scrollTrigger: onLoad ? undefined : { trigger: group, start: "top 85%" },
  });
});
