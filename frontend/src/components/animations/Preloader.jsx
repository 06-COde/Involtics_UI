import { useEffect, useRef } from "react";
import gsap from "gsap";

const WORD = "INVOLTICS";

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const lettersRef = useRef([]);
  const taglineRef = useRef(null);

  useEffect(() => {
    const letters = lettersRef.current;
    const tl = gsap.timeline();

    // Set initial state — scattered, floating, invisible
    gsap.set(letters, {
      opacity: 0,
      y: () => gsap.utils.random(-120, 120),
      x: () => gsap.utils.random(-80, 80),
      rotation: () => gsap.utils.random(-25, 25),
      scale: () => gsap.utils.random(0.4, 1.2),
    });

    gsap.set(taglineRef.current, { opacity: 0, y: 16 });

    // Phase 1 — letters float in from scattered positions
    tl.to(letters, {
      opacity: 1,
      y: 0,
      x: 0,
      rotation: 0,
      scale: 1,
      duration: 1.2,
      stagger: {
        each: 0.08,
        from: "random",
      },
      ease: "power4.out",
    });

    // Phase 2 — tagline appears
    tl.to(
      taglineRef.current,
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      "-=0.3"
    );

    // Phase 3 — hold for a moment
    tl.to({}, { duration: 0.6 });

    // Phase 4 — letters fly upward and out + container fades
    tl.to(letters, {
      y: -60,
      opacity: 0,
      stagger: { each: 0.04, from: "center" },
      duration: 0.7,
      ease: "power3.in",
    });

    tl.to(
      taglineRef.current,
      { opacity: 0, y: -20, duration: 0.4, ease: "power2.in" },
      "<"
    );

    // Phase 5 — shrink out the whole preloader
    tl.to(containerRef.current, {
      scaleY: 0,
      transformOrigin: "top center",
      duration: 0.6,
      ease: "power4.inOut",
      onComplete,
    });
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#080808",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.2rem",
      }}
    >
      {/* Floating letter cluster */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "clamp(2px, 0.6vw, 10px)",
          perspective: "600px",
        }}
      >
        {WORD.split("").map((char, i) => (
          <span
            key={i}
            ref={(el) => (lettersRef.current[i] = el)}
            style={{
              display: "inline-block",
              fontSize: "clamp(3rem, 10vw, 9rem)",
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.02em",
              lineHeight: 1,
              fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
              textTransform: "uppercase",
              willChange: "transform, opacity",
              textShadow: "0px 8px 24px rgba(0,0,0,0.7)", // Deep shadow to separate from background
            }}
          >
            {char}
          </span>
        ))}
      </div>

      {/* Tagline */}
      <p
        ref={taglineRef}
        style={{
          color: "rgba(255,255,255,0.8)", // Increased base opacity
          fontSize: "clamp(0.65rem, 1.2vw, 0.9rem)",
          letterSpacing: "0.35em",
          textTransform: "uppercase",
          fontWeight: 400,
          fontFamily: "'Inter', sans-serif",
          margin: 0,
          textShadow: "0px 2px 8px rgba(0,0,0,0.8)", // Text shadow 
        }}
      >
        Digital Innovation
      </p>
    </div>
  );
}