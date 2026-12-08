"use client";

import { useEffect, useRef, useState } from "react";

// Small pointer effects for the whole site. Every one is decoration: the page reads and works without it.
// Nothing runs for visitors who ask for reduced motion. Styles are in app/effects.css. Positions are set with
// element.style.setProperty, which the security policy allows (it only blocks style attributes in the markup).
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const mouse = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

// Mounted once in the layout. Listeners sit on the document, so they keep working after client-side navigation.
//   [data-ripple]   a tap sends a pond ripple across it (inside its [data-ripple-host], if it has one)
//   [data-magnetic] the button leans gently toward a nearby mouse pointer (mouse only)
//   .world          the mouse lights up the world map under it (mouse only; see .map-lit)
export function Effects() {
  useEffect(() => {
    if (calm()) return;

    const ripple = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-ripple]");
      if (!el) return;
      const host = (el.querySelector("[data-ripple-host]") ?? el) as HTMLElement;
      const box = host.getBoundingClientRect();
      const ring = document.createElement("span");
      ring.className = "ripple";
      ring.setAttribute("aria-hidden", "true");
      ring.style.setProperty("--x", `${e.clientX - box.left}px`);
      ring.style.setProperty("--y", `${e.clientY - box.top}px`);
      ring.addEventListener("animationend", () => ring.remove());
      host.append(ring);
    };
    document.addEventListener("pointerdown", ripple);
    if (!mouse()) return () => document.removeEventListener("pointerdown", ripple);

    const pulled = new Set<HTMLElement>();
    let lit: HTMLElement | null = null;
    let last: PointerEvent | null = null;
    let frame = 0;

    const release = () => {
      for (const el of pulled) el.style.removeProperty("translate");
      pulled.clear();
      if (lit) delete lit.dataset.lit;
      lit = null;
    };

    const update = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      for (const el of document.querySelectorAll<HTMLElement>("[data-magnetic]")) {
        const box = el.getBoundingClientRect();
        const dx = e.clientX - (box.left + box.width / 2);
        const dy = e.clientY - (box.top + box.height / 2);
        if (Math.abs(dx) < box.width / 2 + 40 && Math.abs(dy) < box.height / 2 + 40) {
          el.style.translate = `${(dx * 0.22).toFixed(1)}px ${(dy * 0.3).toFixed(1)}px`;
          pulled.add(el);
        } else if (pulled.has(el)) {
          el.style.removeProperty("translate");
          pulled.delete(el);
        }
      }
      const world = (e.target as Element | null)?.closest?.<HTMLElement>(".world") ?? null;
      if (lit && lit !== world) delete lit.dataset.lit;
      lit = world;
      if (world) {
        const box = world.getBoundingClientRect();
        world.style.setProperty("--mx", `${(e.clientX - box.left).toFixed(0)}px`);
        world.style.setProperty("--my", `${(e.clientY - box.top).toFixed(0)}px`);
        world.dataset.lit = "";
      }
    };
    const move = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const out = (e: PointerEvent) => {
      if (!e.relatedTarget) release();
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", out);
    return () => {
      document.removeEventListener("pointerdown", ripple);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", out);
      cancelAnimationFrame(frame);
      release();
    };
  }, []);
  return null;
}

// A word that rattles through letters like a port departure board when it scrolls into view, then settles.
// The real word is always in the page (for search engines, screen readers and visitors without JavaScript);
// the flapping copy is hidden from screen readers. Each letter keeps the width of its final letter, so nothing
// shifts. Words in non-Latin scripts (Arabic, Hindi, Chinese) are left whole, because splitting them breaks
// how their letters join.
const POOL = { digit: "0123456789", upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", lower: "abcdefghijklmnopqrstuvwxyz" };
const poolFor = (c: string) => (/\d/.test(c) ? POOL.digit : /[A-Z]/.test(c) ? POOL.upper : /[a-z]/.test(c) ? POOL.lower : "");

export function SplitFlap({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(text);
  useEffect(() => {
    const el = ref.current;
    if (!el || calm() || /[^\x20-\x7e]/.test(text)) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        let step = 0;
        timer = window.setInterval(() => {
          step++;
          const next = [...text].map((c, i) => {
            const pool = poolFor(c);
            return !pool || step >= 6 + i * 3 ? c : (pool[Math.floor(Math.random() * pool.length)] ?? c);
          });
          setShown(next.join(""));
          if (step >= 6 + text.length * 3) window.clearInterval(timer);
        }, 70);
      },
      { threshold: 0.8 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [text]);
  return (
    <span ref={ref} className="flap-word">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {[...text].map((c, i) => (
          <span key={i} className="flap">
            <span className="flap-size">{c}</span>
            <span key={shown[i]} className="flap-face">
              {shown[i] ?? c}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
