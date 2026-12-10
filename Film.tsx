"use client";

import { Children, useEffect, useRef, useState } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// Contour lines that draw themselves as you scroll (pure SVG, built once).
const CONTOURS = Array.from({ length: 13 }, (_, i) => {
  const pts: string[] = [];
  for (let x = 0; x <= 1600; x += 50) {
    const y =
      80 + i * 62 +
      Math.sin(x / 210 + i * 0.7) * 34 +
      Math.sin(x / 95 + i * 1.9) * 12 +
      Math.cos(x / 400 - i) * 28;
    pts.push(`${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
});

export default function Film({
  children,
  labels,
  ids,
  per = 115,
}: {
  children: React.ReactNode;
  labels: string[];
  ids?: string[];
  per?: number;
}) {
  const items = Children.toArray(children);
  const n = items.length;
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const scenes = Array.from(el.querySelectorAll<HTMLElement>(":scope > .stage > .scene"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let last = -1;
    let mx = 50;
    let my = 40;

    const update = () => {
      raf = 0;
      if (reduce.matches) {
        scenes.forEach((s) => (s.inert = false));
        return;
      }
      const r = el.getBoundingClientRect();
      const total = Math.max(1, r.height - window.innerHeight);
      const s = clamp(-r.top / total);
      const u = s * (n - 1);
      el.style.setProperty("--s", s.toFixed(4));
      el.style.setProperty("--mx", mx + "%");
      el.style.setProperty("--my", my + "%");
      scenes.forEach((sc, i) => {
        const d = u - i;
        const bg = d < 0 ? clamp((d + 1) / 0.5) : 1;
        const t = clamp(Math.min((d + 0.45) / 0.25, (0.55 - d) / 0.25));
        const q = clamp((d + 0.42) / 0.5);
        sc.style.setProperty("--d", d.toFixed(3));
        sc.style.setProperty("--bg", bg.toFixed(3));
        sc.style.setProperty("--t", t.toFixed(3));
        sc.style.setProperty("--q", q.toFixed(3));
        sc.style.visibility = d > -1 && d <= 0.5 ? "visible" : "hidden";
        sc.inert = t < 0.5;
        sc.style.zIndex = String(i + 1);
      });
      const idx = Math.round(u);
      if (idx !== last) {
        last = idx;
        setActive(idx);
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth) * 100;
      my = (e.clientY / window.innerHeight) * 100;
      queue();
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("pointermove", onMove, { passive: true });
    reduce.addEventListener("change", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("pointermove", onMove);
      reduce.removeEventListener("change", queue);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [n]);

  const jump = (i: number, smooth = true) => {
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const total = Math.max(1, r.height - window.innerHeight);
    window.scrollTo({
      top: window.scrollY + r.top + (i / Math.max(1, n - 1)) * total,
      behavior: smooth ? "smooth" : "auto",
    });
  };

  useEffect(() => {
    const onJump = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const i = ids ? ids.indexOf(id) : -1;
      if (i >= 0) jump(i);
    };
    window.addEventListener("film-jump", onJump);
    const h = window.location.hash.slice(1);
    if (h && ids && ids.indexOf(h) >= 0) setTimeout(() => jump(ids.indexOf(h), false), 60);
    return () => window.removeEventListener("film-jump", onJump);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pad = (v: number) => String(v).padStart(2, "0");

  return (
    <div
      className="film"
      ref={root}
      style={{ ["--span" as string]: `${(n - 1) * per}dvh`, ["--n" as string]: n }}
    >
      <div className="stage">
        {items.map((child, i) => (
          <div className="scene" key={i} data-i={i} aria-label={labels[i]}>
            {child}
          </div>
        ))}

        <div className="film-fx" aria-hidden="true">
          <svg className="contours" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
            {CONTOURS.map((d, i) => (
              <path key={i} d={d} pathLength={1} style={{ ["--ci" as string]: i }} />
            ))}
          </svg>
          <div className="light" />
        </div>

        <div className="hud" aria-hidden="true">
          <span className="hud-count">
            {pad(active + 1)}<i>/</i>{pad(n)}
          </span>
          <span className="hud-label">{labels[active]}</span>
          <span className="hud-coord">29.731° S&nbsp;&nbsp;29.372° E</span>
        </div>

        <nav className="rail" aria-label="Scenes on this page">
          {labels.map((l, i) => (
            <button
              key={l}
              type="button"
              className={i === active ? "on" : ""}
              onClick={() => jump(i)}
              aria-label={`Go to ${l}`}
              aria-current={i === active}
            >
              <span>{l}</span>
              <b />
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
