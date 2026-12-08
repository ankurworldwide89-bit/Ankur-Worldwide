// Home page pieces: hero art, line icons, world map, WhatsApp link.
// All drawings are decorative (aria-hidden) and use no inline style attributes (the security policy forbids them).
import DottedMap from "dotted-map";
import { company } from "@/content/company";
import { MarkPaths } from "./Logo";

type Art = { className?: string };

// The logo mark, large, with smoke rising from the sprout. Motion: .smoke and .ember in globals.css.
export function HeroArt({ className }: Art) {
  return (
    <svg viewBox="0 0 400 720" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="hero-smoke" gradientUnits="userSpaceOnUse" x1="0" y1="260" x2="0" y2="0">
          <stop offset="0" stopColor="#e59b4c" stopOpacity="0.8" />
          <stop offset="0.5" stopColor="#faf7f0" stopOpacity="0.4" />
          <stop offset="1" stopColor="#faf7f0" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="hero-glow">
          <stop offset="0" stopColor="#d98638" stopOpacity="0.15" />
          <stop offset="1" stopColor="#d98638" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="420" r="230" fill="url(#hero-glow)" />
      <g className="smoke smoke-hero blur-[1.5px]" stroke="url(#hero-smoke)" strokeLinecap="round">
        <path pathLength="1" strokeWidth="3" d="M200 262C165 215 245 180 205 130S150 60 215 0" />
        <path pathLength="1" strokeWidth="2" d="M196 262C232 220 160 180 196 128S262 70 188 4" />
        <path pathLength="1" strokeWidth="1.4" d="M204 262C188 225 226 190 214 140S174 80 206 10" />
      </g>
      <g transform="translate(40 230) scale(1.6)">
        <MarkPaths />
      </g>
    </svg>
  );
}

const icon = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

// Line icons for the facts band, in the order of t.home.facts.
export const FactIcons = [
  <svg key="years" viewBox="0 0 32 32" aria-hidden="true" {...icon}><circle cx="16" cy="16" r="12" /><path d="M16 9v7l5 3" /></svg>,
  <svg key="gen" viewBox="0 0 32 32" aria-hidden="true" {...icon}><circle cx="16" cy="6" r="3" /><circle cx="7" cy="26" r="3" /><circle cx="16" cy="26" r="3" /><circle cx="25" cy="26" r="3" /><path d="M16 9v6M7 23v-4h18v4M16 15v8" /></svg>,
  <svg key="made" viewBox="0 0 32 32" aria-hidden="true" {...icon}><path d="M16 29s9-8.5 9-15a9 9 0 0 0-18 0c0 6.5 9 15 9 15Z" /><circle cx="16" cy="14" r="3" /></svg>,
  <svg key="world" viewBox="0 0 32 32" aria-hidden="true" {...icon}><circle cx="16" cy="16" r="12" /><ellipse cx="16" cy="16" rx="5" ry="12" /><path d="M4 16h24M6 9h20M6 23h20" /></svg>,
];

// Line icons for the five order steps, in the order of t.home.process.steps.
export const StepIcons = [
  <svg key="inquiry" viewBox="0 0 48 48" aria-hidden="true" {...icon}><rect x="7" y="12" width="34" height="24" rx="2" /><path d="m8 14 16 12 16-12" /></svg>,
  <svg key="sample" viewBox="0 0 48 48" aria-hidden="true" {...icon}><path d="M8 17 24 9l16 8v16l-16 8-16-8Z" /><path d="m8 17 16 8 16-8M24 25v16" /></svg>,
  <svg key="quote" viewBox="0 0 48 48" aria-hidden="true" {...icon}><path d="M13 6h16l8 8v28H13Z" /><path d="M29 6v8h8M18 22h14M18 28h14M18 34h9" /></svg>,
  <svg key="production" viewBox="0 0 48 48" aria-hidden="true" {...icon}><path d="M14 42 22 8M20 42l6-34M26 42l4-34M32 42l2-34" /><path d="M10 34h28" /></svg>,
  <svg key="shipment" viewBox="0 0 48 48" aria-hidden="true" {...icon}><path d="M6 30h36l-5 9H11Z" /><path d="M12 30V19h24v11M18 19v-6h12v6" /><path d="M4 43c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2 3-2 6-2 3 2 6 2" /></svg>,
];

// Example destinations for the route lines. Not customers: the note under the map says so.
const destinations = [
  { lat: 25.2, lng: 55.3 }, // Dubai
  { lat: 51.5, lng: -0.1 }, // London
  { lat: 40.7, lng: -74 }, // New York
  { lat: 6.5, lng: 3.4 }, // Lagos
  { lat: -4, lng: 39.7 }, // Mombasa
  { lat: 1.3, lng: 103.8 }, // Singapore
  { lat: -33.9, lng: 151.2 }, // Sydney
  { lat: -23.9, lng: -46.3 }, // Santos
];
const BAGASARA = { lat: 21.48, lng: 70.95 };

// Dotted world map, worked out once at build time. Route lines draw themselves as the map scrolls in.
export function WorldMap({ origin, className }: { origin: string; className?: string }) {
  const map = new DottedMap({ height: 46, grid: "diagonal" });
  const { width, height } = map.image;
  const dots = map
    .getPoints()
    .map((p) => `M${p.x.toFixed(1)} ${p.y.toFixed(1)}h0`)
    .join("");
  const pin = (at: { lat: number; lng: number }) => {
    const p = map.getPin(at);
    if (!p) throw new Error(`No map point for ${at.lat}, ${at.lng}`);
    return p;
  };
  const home = pin(BAGASARA);
  const routes = destinations.map((d) => {
    const to = pin(d);
    const mx = (home.x + to.x) / 2;
    const my = Math.min(home.y, to.y) - Math.abs(to.x - home.x) * 0.22 - 2;
    return { to, d: `M${home.x.toFixed(1)} ${home.y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}` };
  });
  const viewBox = `-2 -8 ${width + 4} ${height + 10}`;
  const lines = (
    <g className="map-routes" fill="none" strokeWidth="0.35" strokeLinecap="round">
      {routes.map((r) => (
        <path key={r.d} pathLength="1" d={r.d} />
      ))}
    </g>
  );
  const ports = routes.map((r) => <circle key={`${r.to.x}-${r.to.y}`} cx={r.to.x} cy={r.to.y} r="0.8" className="map-port" />);
  return (
    <>
      <svg viewBox={viewBox} role="img" aria-label={origin} className={className}>
        <g className="map-dots">
          <path id="map-dots" d={dots} strokeWidth="0.55" strokeLinecap="round" />
        </g>
        {lines}
        {ports}
        <circle cx={home.x} cy={home.y} r="2.6" className="map-home-ring" />
        <circle cx={home.x} cy={home.y} r="1.2" className="map-home" />
      </svg>
      {/* Spotlight: a brighter copy that shows only around the mouse (app/effects.css, .map-lit). */}
      <div className="map-lit" aria-hidden="true">
        <svg viewBox={viewBox} className="size-full">
          <use href="#map-dots" className="map-dots-lit" />
          {lines}
          {ports}
        </svg>
      </div>
    </>
  );
}

// WhatsApp chat link, from the phone number in content/company.ts.
export const whatsappUrl = `https://wa.me/${company.phone.replace(/\D/g, "")}`;

export function WhatsAppIcon({ className }: Art) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

export function WhatsAppFloat({ label }: { label: string }) {
  return (
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="wa-float" data-magnetic data-ripple>
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
