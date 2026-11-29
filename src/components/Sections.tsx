import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { IG, IG_URL, IMAGES, PORTFOLIO, SERVICES, WHY, WA, wa, type Project } from "../config";
import { rv } from "../motion";

function Img({ src, alt }: { src: string; alt: string }) {
  const [ok, setOk] = useState(true);
  return src && ok ? <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setOk(false)} /> : null;
}

export function About() {
  return (
    <section id="about"><div className="wrap about">
      <motion.div {...rv}>
        <h2>YOUR MOMENTS. OUR CINEMA.</h2>
        <p className="lead">At MR SHOOTS, we transform ordinary moments into extraordinary cinematic memories. From stunning drone perspectives to creative iPhone filmmaking, every frame is captured with passion, precision and creativity.</p>
      </motion.div>
      <motion.div {...rv} className="frame">
        <Img src={IMAGES.about} alt="MR SHOOTS" />
        {!IMAGES.about && "Add your photo in src/config.ts"}
      </motion.div>
    </div></section>
  );
}

export function Services() {
  return (
    <section id="services"><div className="wrap">
      <motion.h2 {...rv}>Six ways we film your story.</motion.h2>
      <div className="svc">
        {SERVICES.map(([t, d]) => (
          <motion.article {...rv} className="card" key={t}>
            <h3>{t}</h3><p>{d}</p>
            <a target="_blank" rel="noopener noreferrer" href={wa(`Hello MR SHOOTS! I want to book: ${t}. Please share your packages and availability.`)}>Book on WhatsApp</a>
          </motion.article>
        ))}
      </div>
    </div></section>
  );
}

function Tile({ p, open }: { p: Project; open: (p: Project) => void }) {
  const v = useRef<HTMLVideoElement>(null);
  const play = () => { const el = v.current; if (!el) return; if (!el.src) el.src = el.dataset.src!; el.play().catch(() => {}); };
  const stop = () => v.current?.pause();
  return (
    <button className={"frame" + (p.src || p.video ? "" : " empty")} aria-label={"Open " + p.title}
      onClick={() => open(p)} onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop}>
      <Img src={p.src} alt={p.title} />
      {p.video && <video ref={v} muted loop playsInline preload="none" data-src={p.video} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />}
      <span className="cap">{p.title}<small>{p.cat}</small></span>
    </button>
  );
}

export function Portfolio() {
  const cats = ["All", ...Array.from(new Set(PORTFOLIO.map((p) => p.cat)))];
  const [cur, setCur] = useState("All");
  const [view, setView] = useState<Project | null>(null);
  return (
    <section id="portfolio"><div className="wrap">
      <motion.h2 {...rv}>Work that moves.</motion.h2>
      <div className="tabs" role="group" aria-label="Portfolio categories">
        {cats.map((c) => <button key={c} aria-pressed={c === cur} onClick={() => setCur(c)}>{c}</button>)}
      </div>
      <div className="grid">
        {PORTFOLIO.filter((p) => cur === "All" || p.cat === cur).map((p) => <Tile key={p.title + p.cat} p={p} open={setView} />)}
      </div>
      {view && (
        <div id="lb" className="on" role="dialog" aria-modal="true" aria-label="Viewer" onClick={(e) => e.target === e.currentTarget && setView(null)}>
          <div className="box">
            <button className="x" autoFocus onClick={() => setView(null)}>Close</button>
            <div className="frame">
              {view.video ? <video src={view.video} controls autoPlay playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", background: "#000" }} />
                : view.src ? <Img src={view.src} alt={view.title} /> : `${view.title} (${view.cat}): add media in src/config.ts`}
            </div>
          </div>
        </div>
      )}
    </div></section>
  );
}

export function Why() {
  return (
    <section id="why"><div className="wrap">
      <motion.h2 {...rv}>MORE THAN A CAMERA. IT’S AN EXPERIENCE.</motion.h2>
      <div className="why">
        {WHY.map(([t, d, p]) => (
          <motion.div {...rv} key={t}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={p} /></svg>
            <h3>{t}</h3><p>{d}</p>
          </motion.div>
        ))}
      </div>
    </div></section>
  );
}

export function Booking() {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const g = (k: string) => String(d.get(k) || "").trim();
    const m = `Hello MR SHOOTS! I want to book a cinematic shoot. Please share your packages and availability.\n\nName: ${g("name")}\nPhone: ${g("phone")}\nEvent type: ${g("type")}\nDate: ${g("date")}\nLocation: ${g("loc")}` + (g("note") ? `\nRequirements: ${g("note")}` : "");
    window.open(wa(m), "_blank", "noopener");
  };
  return (
    <section id="booking"><div className="wrap">
      <motion.h2 {...rv}>LET’S CREATE SOMETHING UNFORGETTABLE.</motion.h2>
      <p className="lead">Fill this in and we’ll open WhatsApp with your details ready to send. Packages and availability are confirmed there.</p>
      <form onSubmit={submit}>
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Phone number<input name="phone" type="tel" required autoComplete="tel" /></label>
        <label>Event type<select name="type" required defaultValue=""><option value="">Choose one</option>{SERVICES.map(([t]) => <option key={t}>{t}</option>)}</select></label>
        <label>Event date<input name="date" type="date" required /></label>
        <label className="full">Location<input name="loc" required /></label>
        <label className="full">Additional requirements<textarea name="note" rows={4} /></label>
        <button className="btn" type="submit">Send on WhatsApp</button>
      </form>
    </div></section>
  );
}

export function Instagram() {
  return (
    <section id="instagram"><div className="wrap">
      <motion.h2 {...rv}>FOLLOW THE CINEMA.</motion.h2>
      <p className="lead">@mynuu.___</p>
      <div className="ig">{IG.map((s, i) => <div className="frame" key={i}><Img src={s} alt="Instagram post" /></div>)}</div>
      <a className="btn" href={IG_URL} target="_blank" rel="noopener noreferrer">FOLLOW US ON INSTAGRAM</a>
    </div></section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="foot">
        <div><div className="big">MR SHOOTS</div><p>CAPTURE YOUR MEMORIES.</p><p>Anantapur, Andhra Pradesh, India.</p></div>
        <ul><li><a href="#about">About</a></li><li><a href="#services">Services</a></li><li><a href="#portfolio">Portfolio</a></li><li><a href="#booking">Book</a></li></ul>
        <ul>
          <li><a href={IG_URL} target="_blank" rel="noopener noreferrer">Instagram: @mynuu.___</a></li>
          <li><a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer">WhatsApp: +91 63023 11157</a></li>
        </ul>
      </div>
      <p className="copy">© 2026 MR SHOOTS. All rights reserved.</p>
    </footer>
  );
}
