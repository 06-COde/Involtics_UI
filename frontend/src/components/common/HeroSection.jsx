import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const subRef = useRef(null);
  const ctaRowRef = useRef(null);
  const badgeRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance — staggered from top
      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.2 });

      gsap.set([badgeRef.current, headlineRef.current, subRef.current, ctaRowRef.current], {
        opacity: 0,
        y: 40,
      });

      tl.to(badgeRef.current, { opacity: 1, y: 0, duration: 0.6 });
      tl.to(headlineRef.current, { opacity: 1, y: 0, duration: 0.9 }, "-=0.3");
      tl.to(subRef.current, { opacity: 1, y: 0, duration: 0.7 }, "-=0.5");
      tl.to(ctaRowRef.current, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4");

      // Scroll — stat cards reveal
      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.12,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 80%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: "100vh",
        background: "transparent",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "120px clamp(1.5rem, 6vw, 5rem) 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle grid lines bg */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          pointerEvents: "none",
        }}
      />

      {/* Glow orb */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "-10%",
          width: "55vw",
          height: "55vw",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(120,80,255,0.08) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", maxWidth: "1100px" }}>
        {/* Badge */}
        <div
          ref={badgeRef}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "100px",
            padding: "0.3rem 1rem",
            marginBottom: "2rem",
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#7fffb0",
              display: "inline-block",
            }}
          />
          <span
            style={{
              fontSize: "0.75rem",
              color: "rgba(255,255,255,0.5)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Now accepting projects
          </span>
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          style={{
            fontSize: "clamp(2.8rem, 8vw, 7.5rem)",
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
            margin: "0 0 1.8rem",
            maxWidth: "14ch",
          }}
        >
          We build things that{" "}
          <span
            style={{
              color: "transparent",
              WebkitTextStroke: "1.5px rgba(255,255,255,0.35)",
            }}
          >
            move.
          </span>
        </h1>

        {/* Sub */}
        <p
          ref={subRef}
          style={{
            fontSize: "clamp(0.95rem, 1.8vw, 1.15rem)",
            color: "rgba(255,255,255,0.45)",
            lineHeight: 1.7,
            maxWidth: "52ch",
            margin: "0 0 2.5rem",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
          }}
        >
          Involtics is a digital innovation studio crafting high-performance
          interfaces, scalable systems, and brand experiences that feel alive.
        </p>

        {/* CTA row */}
        <div
          ref={ctaRowRef}
          style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}
        >
          <button
            style={{
              background: "#fff",
              color: "#080808",
              border: "none",
              borderRadius: "100px",
              padding: "0.75rem 2rem",
              fontSize: "0.9rem",
              fontWeight: 600,
              fontFamily: "'Inter', sans-serif",
              cursor: "pointer",
              letterSpacing: "0.01em",
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            See our work
          </button>
          <button
            style={{
              background: "transparent",
              color: "rgba(255,255,255,0.6)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "100px",
              padding: "0.75rem 2rem",
              fontSize: "0.9rem",
              fontWeight: 400,
              fontFamily: "'Inter', sans-serif",
              cursor: "pointer",
              letterSpacing: "0.01em",
              transition: "color 0.2s ease, border-color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#fff";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(255,255,255,0.6)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
            }}
          >
            Get in touch →
          </button>
        </div>
      </div>

      {/* Stat cards — scroll triggered */}
      <div
        ref={gridRef}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "1px",
          marginTop: "clamp(4rem, 10vh, 8rem)",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          borderLeft: "1px solid rgba(255,255,255,0.07)",
          position: "relative",
        }}
      >
        {[
          { value: "120+", label: "Projects shipped" },
          { value: "6yrs", label: "In the field" },
          { value: "98%", label: "Client retention" },
          { value: "∞", label: "Coffees consumed" },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              padding: "2rem 1.8rem",
              borderRight: "1px solid rgba(255,255,255,0.07)",
              borderBottom: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <p
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 800,
                color: "#fff",
                margin: "0 0 0.3rem",
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "-0.03em",
              }}
            >
              {stat.value}
            </p>
            <p
              style={{
                fontSize: "0.8rem",
                color: "rgba(255,255,255,0.35)",
                margin: 0,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}