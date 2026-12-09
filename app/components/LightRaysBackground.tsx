import React from "react";
import styles from "./LightRaysBackground.module.css";

// Decorative background. Animated with CSS (opacity and transform only) so it runs
// off the main thread and never delays the page content.
const particles = Array.from({ length: 20 }, (_, index) => ({
  left: `${(index * 13) % 100}%`,
  top: `${(index * 29) % 100}%`,
  xOffset: (index % 5) * 8 - 16,
  duration: 12 + (index % 4) * 2,
  delay: index * 0.5,
}));

const rays = Array.from({ length: 12 }, (_, i) => {
  const angle = ((i * 30 - 90) * Math.PI) / 180;
  return {
    x2: Math.round(600 + 800 * Math.cos(angle)),
    y2: Math.round(400 + 800 * Math.sin(angle)),
    stroke: `url(#ray${(i % 3) + 1})`,
    width: i % 2 === 0 ? 80 : 60,
    duration: 10 + i * 0.5,
    delay: i * 0.2,
  };
});

const beams = [
  { d: "M 600 400 L 100 0", stroke: "url(#ray1)", width: 100, low: 0.2, high: 0.4, duration: 7, delay: 0 },
  { d: "M 600 400 L 1100 0", stroke: "url(#ray2)", width: 100, low: 0.2, high: 0.4, duration: 9, delay: 1 },
  { d: "M 600 400 L 0 800", stroke: "url(#ray3)", width: 80, low: 0.15, high: 0.35, duration: 8, delay: 2 },
  { d: "M 600 400 L 1200 800", stroke: "url(#ray1)", width: 80, low: 0.15, high: 0.35, duration: 11, delay: 3 },
];

type CssVars = React.CSSProperties & Record<`--${string}`, string | number>;

export default function LightRaysBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Base gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br from-white via-[#E6F7F1] to-[#F0FBF8] ${styles.gradient}`} />

      {/* Light rays */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Gradient definitions for rays */}
          <linearGradient id="ray1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00A56A" stopOpacity="0" />
            <stop offset="50%" stopColor="#00A56A" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#008060" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="ray2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#008060" stopOpacity="0" />
            <stop offset="50%" stopColor="#00A56A" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#E6F7F1" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="ray3" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E6F7F1" stopOpacity="0" />
            <stop offset="50%" stopColor="#00A56A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#008060" stopOpacity="0" />
          </linearGradient>

          {/* Radial gradient for glow effect */}
          <radialGradient id="glow">
            <stop offset="0%" stopColor="#00A56A" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#00A56A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Central glow */}
        <circle cx="600" cy="400" r="300" fill="url(#glow)" className={styles.glow} />

        {rays.map((ray, i) => (
          <line
            key={i}
            x1={600}
            y1={400}
            x2={ray.x2}
            y2={ray.y2}
            stroke={ray.stroke}
            strokeWidth={ray.width}
            strokeLinecap="round"
            className={styles.ray}
            style={{ animationDuration: `${ray.duration}s`, animationDelay: `${ray.delay}s` }}
          />
        ))}

        {beams.map((beam) => (
          <path
            key={beam.d}
            d={beam.d}
            stroke={beam.stroke}
            strokeWidth={beam.width}
            strokeLinecap="round"
            className={styles.beam}
            style={{
              "--low": beam.low,
              "--high": beam.high,
              animationDuration: `${beam.duration}s`,
              animationDelay: `${beam.delay}s`,
            } as CssVars}
          />
        ))}
      </svg>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {particles.map((particle, index) => (
          <div
            key={index}
            className={`absolute w-1 h-1 bg-[#00A56A] rounded-full ${styles.particle}`}
            style={{
              left: particle.left,
              top: particle.top,
              "--x": `${particle.xOffset}px`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
            } as CssVars}
          />
        ))}
      </div>
    </div>
  );
}
