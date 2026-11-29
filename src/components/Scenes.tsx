import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCENES } from "../config";

gsap.registerPlugin(ScrollTrigger);

/** Each scene opens like a lens iris as it scrolls in (GSAP ScrollTrigger). */
export default function Scenes() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".scene").forEach((sc) => {
        const pin = sc.querySelector(".pin") as HTMLElement;
        if (rm) { pin.style.setProperty("--r", "75%"); return; }
        gsap.fromTo(pin, { "--r": "0%" }, { "--r": "75%", ease: "none",
          scrollTrigger: { trigger: sc, start: "top bottom", end: "top 20%", scrub: true } });
      });
    }, root);

    const io = new IntersectionObserver((es) => es.forEach((x) => {
      const v = x.target as HTMLVideoElement;
      if (x.isIntersecting) { if (!v.src) v.src = v.dataset.src!; if (!rm) v.play().catch(() => {}); } else v.pause();
    }), { rootMargin: "200px" });
    root.current!.querySelectorAll("video").forEach((v) => io.observe(v));
    return () => { ctx.revert(); io.disconnect(); };
  }, []);

  return (
    <section id="scenes" ref={root} aria-label="Cinematic scenes">
      {SCENES.map((s) => (
        <div className="scene" key={s.t}>
          <div className="pin">
            <div className="media">
              {s.video ? <video muted loop playsInline preload="none" data-src={s.video} poster={s.poster || undefined} /> : "Add footage for this scene in src/config.ts"}
            </div>
            <div className="txt"><h2>{s.t}</h2><p>{s.d}</p></div>
          </div>
        </div>
      ))}
    </section>
  );
}
