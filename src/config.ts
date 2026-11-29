/* ===== EDIT YOUR CONTENT HERE =====
   Put images/videos in /public (e.g. /public/media/wedding1.webp) and reference them as "/media/wedding1.webp".
   Empty src shows a framed placeholder, never a broken image. */
export const WA = "916302311157";
export const IG_URL = "https://www.instagram.com/mynuu.___/";
export const wa = (t: string) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

/** Optional realistic camera model, e.g. "/models/cinema-camera.glb". Empty = built-in model. */
export const CAMERA_GLB = "";

export const IMAGES = { about: "" };

export type Project = { cat: string; title: string; src: string; video?: string };
export const PORTFOLIO: Project[] = [
  { cat: "Weddings", title: "Wedding film", src: "" },
  { cat: "Drone", title: "Aerial reveal", src: "" },
  { cat: "Events", title: "Birthday night", src: "" },
  { cat: "Cinematic Reels", title: "iPhone reel", src: "" },
  { cat: "Special Moments", title: "Special occasion", src: "" },
  { cat: "Weddings", title: "Ceremony", src: "" },
  { cat: "Drone", title: "Golden hour flight", src: "" },
  { cat: "Events", title: "Event coverage", src: "" },
];

export const IG: string[] = ["", "", "", "", "", ""];

/** Full-screen scroll scenes. video = compressed .mp4/.webm, poster = still image. */
export const SCENES = [
  { t: "Wedding films", d: "The ceremony and the celebration, in slow motion.", video: "", poster: "" },
  { t: "Drone", d: "The view from above that nobody else gets.", video: "", poster: "" },
  { t: "iPhone cinema", d: "Film-grade shots from the phone in our hands.", video: "", poster: "" },
  { t: "Events and celebrations", d: "The energy of the whole room, kept.", video: "", poster: "" },
];

export const SERVICES = [
  ["Cinematic Drone Shoots", "Sweeping aerial shots of venues, landscapes and celebrations."],
  ["iPhone Cinematic Shoots", "Film-grade look, smooth motion and grading from the phone in our hands."],
  ["Wedding Films", "The vows, the details and the dance floor, cut into a film you will rewatch."],
  ["Birthday & Event Shoots", "Photos and video that capture the energy of the whole room."],
  ["Personal Reels", "Short, sharp reels made to stand out on your feed."],
  ["Special Occasion Films", "Engagements, anniversaries, launches. Any day worth keeping."],
];

export const WHY = [
  ["Cinematic storytelling", "Every shoot has a beginning, a build and a payoff.", "M4 6h16v12H4zM9 6v12M15 6v12"],
  ["Creative camera angles", "Low, high, moving and aerial, chosen to suit the moment.", "M3 12l9-8 9 8M6 11v9h12v-9"],
  ["Professional editing", "Colour, sound and pacing finished with care.", "M5 4v16M19 4v16M5 12h14M9 8l-4 4 4 4"],
  ["Fast delivery", "Your footage back to you without long waits.", "M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z"],
  ["Premium visual quality", "Sharp, clean and graded to look right on any screen.", "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"],
  ["Personalized experience", "We plan around your story, not a fixed template.", "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0"],
];
