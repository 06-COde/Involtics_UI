import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const MagneticButton = ({ children, to, primary }) => {
  const btnRef = useRef(null);
  const textRef = useRef(null);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = btnRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * 0.4;
    const y = (e.clientY - top - height / 2) * 0.4;
    gsap.to(btnRef.current, { x, y, duration: 0.6, ease: "power3.out" });
    gsap.to(textRef.current, { x: x * 0.4, y: y * 0.4, duration: 0.6, ease: "power3.out" });
  };

  const handleMouseLeave = () => {
    gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.3)" });
    gsap.to(textRef.current, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.3)" });
  };

  return (
    <Link to={to} style={{ textDecoration: "none" }}>
      <div 
        ref={btnRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          padding: "1rem 2.5rem", borderRadius: "100px",
          background: primary ? "#fff" : "transparent",
          color: primary ? "#ea580c" : "#fff",
          border: primary ? "none" : "1px solid rgba(255,255,255,0.4)",
          fontWeight: 700, fontSize: "1rem", cursor: "pointer",
          boxShadow: primary ? "0px 8px 32px rgba(0,0,0,0.3)" : "none",
        }}
      >
        <span ref={textRef} style={{ display: "inline-flex", alignItems: "center", gap: "8px", pointerEvents: "none" }}>
          {children}
        </span>
      </div>
    </Link>
  );
};

export default function CallToAction() {
  const sectionRef = useRef(null);
  const orbsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Ambient floating orbs
      orbsRef.current.forEach((orb, i) => {
        gsap.to(orb, {
          y: i % 2 === 0 ? -40 : 40,
          x: i % 2 === 0 ? 30 : -30,
          rotation: 45,
          duration: 4 + i * 1.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      });

      // Epic bounce-in reveal on scroll
      gsap.fromTo(".cta-content > *", 
        { opacity: 0, y: 50, scale: 0.95 },
        { 
          opacity: 1, y: 0, scale: 1, 
          stagger: 0.15, duration: 1, ease: "back.out(1.2)", 
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } 
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ padding: "120px 20px", position: "relative", overflow: "hidden", marginTop: "4rem" }}>
      {/* Orange Gradient Overlay specifically for CTA */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(234, 88, 12, 0.4) 0%, rgba(29, 78, 216, 0.1) 100%)", zIndex: -1 }} />
      
      {/* Orbs */}
      <div ref={el => orbsRef.current[0] = el} style={{ position: "absolute", top: "-10%", right: "10%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)", borderRadius: "50%", zIndex: -1, filter: "blur(20px)" }} />
      <div ref={el => orbsRef.current[1] = el} style={{ position: "absolute", bottom: "-20%", left: "5%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(234,88,12,0.3) 0%, transparent 70%)", borderRadius: "50%", zIndex: -1, filter: "blur(30px)" }} />

      <div className="cta-content" style={{ position: "relative", zIndex: 10, maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
        
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.5rem" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.2)", padding: "8px 20px", borderRadius: "100px", color: "#fff", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
            <Zap size={14} color="#facc15" /> Power Your Future
          </span>
        </div>

        <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 800, color: "#fff", lineHeight: 1.1, marginBottom: "1.5rem", textShadow: "0px 4px 20px rgba(0,0,0,0.5)" }}>
          Ready to Power Your <br /> <span style={{ color: "rgba(255,255,255,0.7)" }}>Sustainable Future?</span>
        </h2>

        <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.8)", marginBottom: "3rem", maxWidth: "60ch", margin: "0 auto 3rem", lineHeight: 1.6 }}>
          Join thousands of satisfied customers who have transformed their energy systems with Involtics solutions.
        </p>

        <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
          <MagneticButton to="/products" primary={true}>Explore Products</MagneticButton>
          <MagneticButton to="/contact" primary={false}>Contact Us <ArrowRight size={18} /></MagneticButton>
        </div>
      </div>
    </section>
  );
}