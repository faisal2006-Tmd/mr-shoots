import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";

/** Progress bar, spotlight, focus cursor, magnetic buttons and shutter transition. */
export default function Chrome() {
  const { scrollYProgress } = useScroll();
  const [shut, setShut] = useState(false);

  useEffect(() => {
    const rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    const cur = document.getElementById("cur")!;
    let mag: HTMLElement | null = null;

    const move = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      document.documentElement.style.setProperty("--sx", e.clientX + "px");
      document.documentElement.style.setProperty("--sy", e.clientY + "px");
      cur.style.left = e.clientX + "px";
      cur.style.top = e.clientY + "px";
      cur.classList.toggle("big2", !!t.closest("a,button,input,select,textarea"));
      const b = t.closest(".btn") as HTMLElement | null;
      if (mag && mag !== b) mag.style.transform = "";
      mag = b;
      if (b && !rm) {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      }
    };
    if (fine) addEventListener("pointermove", move);

    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
      const h = a?.getAttribute("href");
      if (!a || !h || h.length < 2) return;
      const t = document.querySelector(h);
      if (!t) return;
      e.preventDefault();
      if (rm) { t.scrollIntoView(); return; }
      setShut(true);
      setTimeout(() => window.scrollTo({ top: t.getBoundingClientRect().top + scrollY, behavior: "instant" as ScrollBehavior }), 290);
      setTimeout(() => setShut(false), 650);
    };
    document.addEventListener("click", click);
    return () => { removeEventListener("pointermove", move); document.removeEventListener("click", click); };
  }, []);

  return (
    <>
      <motion.div id="prog" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
      <div id="spot" aria-hidden="true" />
      <div id="shut" className={shut ? "go" : ""} aria-hidden="true"><i /><i /></div>
      <div id="cur" aria-hidden="true" />
    </>
  );
}
