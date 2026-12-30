"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * One motion system for the page.
 * - [data-intro-line] / [data-intro-fade]: hero entrance timeline (runs once).
 * - [data-reveal="lines"]: masked line reveal of .reveal-line > span children.
 * - [data-reveal="fade"]: short rise-in for supporting blocks.
 * - [data-count]: counts a number up when it enters the viewport.
 * - [data-fill]: scales an element in along X (launch window, bars).
 * - [data-parallax]: gentle vertical drift tied to scroll.
 * Content is visible by default; nothing runs under prefers-reduced-motion.
 */
export default function GSAPScrollController() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      root.classList.remove("js-motion");
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ease = "expo.out";
    const rtl = root.dir === "rtl";

    const ctx = gsap.context(() => {
      // Hero intro
      const introLines = gsap.utils.toArray<HTMLElement>("[data-intro-line] > span");
      const introFades = gsap.utils.toArray<HTMLElement>("[data-intro-fade]");
      // Drop the CSS pre-hide first so GSAP doesn't read it as an extra px offset
      root.classList.remove("js-motion");
      gsap.set(introLines, { y: 0, yPercent: 110 });
      gsap.set(introFades, { opacity: 0, y: 18 });

      const intro = gsap.timeline({ delay: 0.15 });
      intro
        .to(introLines, { yPercent: 0, duration: 1.2, ease, stagger: 0.09 })
        .to(
          introFades,
          { opacity: 1, y: 0, duration: 0.9, ease, stagger: 0.08 },
          "-=0.75"
        );

      // Section headline line reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        const lines = el.querySelectorAll(".reveal-line > span");
        gsap.fromTo(
          lines,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1.1,
            ease,
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        );
      });

      // Supporting fades
      ScrollTrigger.batch('[data-reveal="fade"]', {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          // After a jump (menu link, reload) the batch holds every block that was
          // skipped. Those stay visible; only what is on screen animates.
          const onScreen = batch.filter((el) => el.getBoundingClientRect().bottom > 0);
          if (!onScreen.length) return;
          gsap.fromTo(
            onScreen,
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.9, ease, stagger: 0.07, overwrite: true }
          );
        },
      });

      // Count-ups
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const decimals = Number(el.dataset.decimals ?? 0);
        const prefix = el.dataset.prefix ?? "";
        const suffix = el.dataset.suffix ?? "";
        const state = { v: 0 };
        const format = (v: number) =>
          prefix +
          v.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }) +
          suffix;
        el.textContent = format(0);
        gsap.to(state, {
          v: target,
          duration: 1.8,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = format(state.v);
          },
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // Fills
      gsap.utils.toArray<HTMLElement>("[data-fill]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.6,
            ease: "expo.inOut",
            transformOrigin: rtl ? "right center" : "left center",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          }
        );
      });

      // Parallax
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax || 12);
        gsap.fromTo(
          el,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
