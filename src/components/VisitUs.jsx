import React from "react";

/**
 * <VisitUs />
 *
 * Layout: horizontal split on large screens (map | details side by side),
 * stacked vertically on small screens (map on top, details below).
 * The breakpoint is handled purely in CSS (`.vu-root` flex-direction
 * inside the injected <style> block) — inline styles can't express
 * @media queries, so the layout-critical wrapper divs use classNames
 * instead of the `styles.*` objects used for everything else.
 *
 * Dependencies: NONE beyond React itself.
 * - No Tailwind required (styles are plain inline JS objects + one <style>
 *   tag for :hover / media queries).
 * - No icon library required (pin/phone/clock/arrow are inline SVG).
 * - No map SDK / API key required (uses the free Google Maps iframe embed,
 *   i.e. https://www.google.com/maps?q=LAT,LNG&output=embed — no billing,
 *   no key needed for this basic embed).
 *
 * Usage:
 *   import VisitUs from "./VisitUs";
 *   <VisitUs />
 *
 * To reuse for a different place, either edit the PLACE object below,
 * or pass a `place` prop with the same shape to override it:
 *   <VisitUs place={{ name: "...", addressLines: [...], phone: "...", hours: "...", lat, lng, mapsUrl }} />
 */

const PLACE = {
  name: "Heaven Furniture BD",
  addressLines: [
    "Lucky Hotel More, North of Bheluaar Dighi",
    "Chattogram 4202, Bangladesh",
  ],
  phone: "+880 1897-020407",
  hours: "Open daily · 8:00 AM – 11:00 PM",
  lat: 22.3541202,
  lng: 91.7918942,
  mapsUrl:
    "https://www.google.com/maps/place/Heaven+Furniture+BD/@22.3540464,91.7916315,20.79z/data=!4m6!3m5!1s0x30acd9f19fe5a80d:0x35c3740755792624!8m2!3d22.3541202!4d91.7918942!16s%2Fg%2F11n49df152",
};

export default function VisitUs({ place = PLACE }) {
  const embedSrc = `https://www.google.com/maps?q=${place.lat},${place.lng}&z=17&output=embed`;

  return (
    <div style={styles.root} className="vu-root">
      <style>{css}</style>

      {/* decorative texture + corner brackets — purely visual */}
      <div style={styles.grain} />
      <span style={{ ...styles.corner, ...styles.cornerTL }} />
      <span style={{ ...styles.corner, ...styles.cornerBR }} />

      {/* ---- map column ---- */}
      <a
        href={place.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Open in Google Maps"
        className="vu-map-wrap"
      >
        <iframe
          title={`Map to ${place.name}`}
          src={embedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="vu-iframe"
        />
        <div className="vu-map-shade" />
        <span className="vu-map-tag">
          Open in Maps
          <ExternalIcon />
        </span>
        <span className="vu-map-pin">
          <PinIcon size={22} />
        </span>
      </a>

      {/* ---- divider (visible only in horizontal / desktop layout) ---- */}
      <div className="vu-divider" aria-hidden="true" />

      {/* ---- content column ---- */}
      <div className="vu-content">
        <div>
          <p style={styles.eyebrow}>
            <PinIcon size={11} />
            Visit Us
          </p>
          <h2 style={styles.title}>{place.name}</h2>
          <p style={styles.sub}>
            Stop by the showroom — click below to open directions in Google Maps.
          </p>

          <div className="vu-body">
            <div className="vu-field vu-field-full">
              <p style={styles.label}>Address</p>
              <a href={place.mapsUrl} target="_blank" rel="noopener noreferrer" style={styles.link} className="vu-link">
                {place.addressLines.map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < place.addressLines.length - 1 && <br />}
                  </span>
                ))}
              </a>
            </div>

            <div className="vu-field">
              <p style={styles.label}>
                <PhoneIcon /> Phone
              </p>
              <a href={`tel:${place.phone.replace(/\s/g, "")}`} style={styles.link} className="vu-link">
                {place.phone}
              </a>
            </div>

            <div className="vu-field">
              <p style={styles.label}>
                <ClockIcon /> Hours
              </p>
              <p style={styles.value}>{place.hours}</p>
            </div>
          </div>
        </div>

        <a href={place.mapsUrl} target="_blank" rel="noopener noreferrer" style={styles.cta} className="vu-cta btn">
          <span>Get Directions</span>
          <span style={styles.ctaArrow} className="vu-cta-arrow">
            →
          </span>
        </a>
      </div>
    </div>
  );
}

/* ---------------- icons ---------------- */

function PinIcon({ size = 11 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path
        d="M12 2C7.86 2 4.5 5.36 4.5 9.5c0 5.25 6.24 11.34 6.5 11.6a1.4 1.4 0 0 0 2 0c.26-.26 6.5-6.35 6.5-11.6C19.5 5.36 16.14 2 12 2Zm0 10.25a2.75 2.75 0 1 1 0-5.5 2.75 2.75 0 0 1 0 5.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, marginRight: 2 }}>
      <path
        d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1.1.5 1.1 1.1V20c0 .6-.5 1-1.1 1C10.6 21 3 13.4 3 4.1 3 3.5 3.5 3 4.1 3H7.4c.6 0 1.1.5 1.1 1.1 0 1.2.2 2.4.6 3.5.1.3 0 .7-.2 1L6.6 10.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, marginRight: 2 }}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------------- styles ---------------- */

const COLORS = {
  walnut: "#1A2A27",
  walnutDeep: "#132320",
  cream: "#f4ecdf",
  brass: "#b8894f",
  brassBright: "#d4a76a",
  line: "rgba(244, 236, 223, 0.12)",
};

const styles = {
  root: {
    position: "relative",
    fontFamily: "Georgia, 'Iowan Old Style', serif",
    maxWidth: 960,
    margin: "0 auto",
    background: `linear-gradient(160deg, ${COLORS.walnut} 0%, ${COLORS.walnutDeep} 100%)`,
    color: COLORS.cream,
    borderRadius: 8,
    overflow: "hidden",
    boxShadow: "0 28px 70px rgba(0,0,0,0.42), 0 0 0 1px rgba(244,236,223,0.05)",
    boxSizing: "border-box",
  },
  grain: {
    position: "absolute",
    inset: 0,
    opacity: 0.5,
    pointerEvents: "none",
    backgroundImage: `radial-gradient(rgba(244,236,223,0.05) 1px, transparent 1px)`,
    backgroundSize: "16px 16px",
  },
  corner: {
    position: "absolute",
    width: 18,
    height: 18,
    borderColor: "rgba(212,167,106,0.5)",
    zIndex: 3,
    pointerEvents: "none",
  },
  cornerTL: { top: 14, left: 14, borderTop: "1px solid", borderLeft: "1px solid" },
  cornerBR: { bottom: 14, right: 14, borderBottom: "1px solid", borderRight: "1px solid" },
  eyebrow: {
    fontFamily: "Helvetica Neue, Arial, sans-serif",
    fontSize: 11,
    letterSpacing: "0.3em",
    textTransform: "uppercase",
    color: COLORS.brassBright,
    margin: "0 0 14px",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  title: {
    fontSize: 30,
    lineHeight: 1.15,
    margin: "0 0 8px",
    fontWeight: 400,
    letterSpacing: "0.01em",
  },
  sub: {
    fontFamily: "Helvetica Neue, Arial, sans-serif",
    fontSize: 13.5,
    color: "rgba(244,236,223,0.55)",
    margin: "0 0 26px",
    lineHeight: 1.6,
    maxWidth: 420,
  },
  label: {
    fontFamily: "Helvetica Neue, Arial, sans-serif",
    fontSize: 10.5,
    letterSpacing: "0.16em",
    textTransform: "uppercase",
    color: COLORS.brassBright,
    margin: "0 0 8px",
    display: "flex",
    alignItems: "center",
  },
  value: {
    fontFamily: "Helvetica Neue, Arial, sans-serif",
    fontSize: 14.5,
    lineHeight: 1.6,
    color: COLORS.cream,
    margin: 0,
  },
  link: {
    fontFamily: "Helvetica Neue, Arial, sans-serif",
    fontSize: 14.5,
    lineHeight: 1.6,
    color: COLORS.cream,
    textDecoration: "none",
  },
  cta: {
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    background: `linear-gradient(135deg, ${COLORS.brassBright}, ${COLORS.brass})`,
    color: COLORS.walnutDeep,
    fontFamily: "Helvetica Neue, Arial, sans-serif",
    fontWeight: 700,
    fontSize: 13,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    padding: "16px 22px",
    borderRadius: 3,
  },
  ctaArrow: { fontSize: 16 },
};

/* Layout (flex direction / widths), hover states, and media queries
   need real CSS — inline styles can't express @media or :hover. */
const css = `
  .vu-root {
    display: flex;
    flex-direction: column;
  }

  /* ---- map column ---- */
  .vu-map-wrap {
    position: relative;
    display: block;
    text-decoration: none;
    overflow: hidden;
  }
  .vu-iframe {
    display: block;
    width: 100%;
    height: 260px;
    border: 0;
    filter: sepia(14%) saturate(80%) contrast(96%) brightness(0.9);
    pointer-events: none;
    transition: filter 0.3s ease, transform 0.5s ease;
  }
  .vu-map-wrap:hover .vu-iframe { filter: sepia(8%) saturate(90%) contrast(98%) brightness(0.98); transform: scale(1.03); }
  .vu-map-shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(19,35,32,0) 45%, rgba(19,35,32,0.6) 100%);
    pointer-events: none;
  }
  .vu-map-tag {
    position: absolute;
    bottom: 14px;
    left: 14px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(19,35,32,0.85);
    backdrop-filter: blur(3px);
    color: ${COLORS.cream};
    font-family: 'Helvetica Neue', Arial, sans-serif;
    font-size: 11px;
    letter-spacing: 0.05em;
    padding: 7px 11px;
    border-radius: 3px;
    border: 1px solid ${COLORS.line};
  }
  .vu-map-pin {
    position: absolute;
    top: 16px;
    right: 16px;
    width: 34px;
    height: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: rgba(19,35,32,0.7);
    border: 1px solid ${COLORS.line};
    color: ${COLORS.brassBright};
  }

  /* ---- divider ---- */
  .vu-divider { display: none; }

  /* ---- content column ---- */
  .vu-content {
    padding: 30px 28px 32px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 24px;
    position: relative;
    z-index: 1;
  }
  .vu-body {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px 24px;
  }
  .vu-field { border-top: 1px solid ${COLORS.line}; padding-top: 12px; }
  .vu-field-full { grid-column: 1 / -1; }

  .vu-link { border-bottom: 1px solid ${COLORS.brass}; transition: border-color 0.2s ease, opacity 0.2s ease; }
  .vu-link:hover { border-color: ${COLORS.brassBright}; opacity: 0.85; }

  .vu-cta { transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease; align-self: flex-start; }
  .vu-cta:hover { filter: brightness(1.06); box-shadow: 0 10px 24px rgba(184,137,79,0.35); transform: translateY(-1px); }
  .vu-cta:active { transform: translateY(0); }
  .vu-cta-arrow { display: inline-block; transition: transform 0.2s ease; }
  .vu-cta:hover .vu-cta-arrow { transform: translateX(4px); }

  .vu-root a:focus-visible { outline: 1px solid ${COLORS.brassBright}; outline-offset: 2px; }

  /* ---- large screens: horizontal split, map | content ---- */
  @media (min-width: 768px) {
    .vu-root { flex-direction: row; align-items: stretch; }
    .vu-map-wrap { flex: 0 0 42%; }
    .vu-iframe { height: 100%; min-height: 380px; }
    .vu-divider {
      display: block;
      width: 1px;
      background: linear-gradient(180deg, transparent, ${COLORS.line} 15%, ${COLORS.line} 85%, transparent);
    }
    .vu-content { flex: 1; padding: 40px 40px 40px 36px; }
    .vu-cta { align-self: flex-start; }
  }

  /* ---- small screens: keep it vertical, tighten spacing ---- */
  @media (max-width: 560px) {
    .vu-body { grid-template-columns: 1fr; gap: 16px; }
    .vu-content { padding: 24px 22px 28px; }
    .vu-iframe { height: 200px; }
  }
`;