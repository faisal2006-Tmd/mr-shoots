import { lazy, Suspense, useCallback, useMemo, useState } from "react";
import Viewfinder from "./Viewfinder";

const Hero3D = lazy(() => import("./Hero3D"));

function hasWebGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

export default function Hero() {
  const [vf, setVf] = useState(false);
  const [f, setF] = useState("2.8");
  const exit = useCallback(() => setVf(false), []);
  const env = useMemo(() => {
    const mob = innerWidth < 800;
    const low = mob && ((navigator.hardwareConcurrency || 4) <= 4 || ((navigator as any).deviceMemory || 4) <= 2);
    return { mob, low, gl: hasWebGL() };
  }, []);

  return (
    <header id="hero" className={vf ? "vfon" : ""}>
      <div id="stage" onClick={() => !vf && setVf(true)} aria-hidden="true">
        {env.gl ? (
          <Suspense fallback={null}><Hero3D vf={vf} onF={setF} mob={env.mob} low={env.low} /></Suspense>
        ) : null}
      </div>
      <div className="hero-copy">
        <p className="loc">ANANTAPUR | INDIA</p>
        <h1><span><b>WE DON’T JUST SHOOT.</b></span><span><b>WE CREATE CINEMA.</b></span></h1>
        <p className="sub">Every moment deserves to become a masterpiece.</p>
        <a className="btn" href="#booking">Book your shoot</a>
        {env.gl && <button className="btn ghost" type="button" onClick={() => setVf(true)}>Look through the lens</button>}
      </div>
      <div className="scroll">Scroll</div>
      <Viewfinder on={vf} f={f} onExit={exit} />
    </header>
  );
}
