import { useEffect, useRef, useState } from "react";

type Props = { on: boolean; f: string; onExit: () => void };
const pad = (n: number) => String(n).padStart(2, "0");

export default function Viewfinder({ on, f, onExit }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [sec, setSec] = useState(0);
  const [dist, setDist] = useState("3.2");

  useEffect(() => {
    if (!on) return;
    setSec(0);
    const r = root.current!;
    if (box.current) box.current.style.transform = `translate(${r.clientWidth / 2}px,${r.clientHeight / 2}px)`;
    const tick = setInterval(() => setSec((s) => s + 1), 1000);
    const move = (e: PointerEvent) => {
      const b = r.getBoundingClientRect();
      const x = e.clientX - b.left, y = e.clientY - b.top;
      if (box.current) box.current.style.transform = `translate(${x}px,${y}px)`;
      setDist((1 + (1 - Math.min(1, Math.max(0, y / b.height))) * 9).toFixed(1));
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && onExit();
    addEventListener("pointermove", move);
    addEventListener("keydown", key);
    return () => { clearInterval(tick); removeEventListener("pointermove", move); removeEventListener("keydown", key); };
  }, [on, onExit]);

  return (
    <div id="vf" ref={root} className={on ? "on" : ""} aria-hidden={!on}>
      <div className="vf-top">
        <span className="rec"><i />REC</span>
        <span>00:{pad(Math.floor(sec / 60) % 60)}:{pad(sec % 60)}</span>
        <span>4K &middot; 24 FPS</span>
        <span className="bat"><u /></span>
      </div>
      <div className="vf-grid" />
      <div id="vfbox" ref={box}><span>{dist} m</span></div>
      <div className="vf-bot">
        <span>ISO 800</span>
        <span>f/{f}</span>
        <button className="btn ghost" type="button" onClick={onExit}>Exit viewfinder</button>
      </div>
    </div>
  );
}
