import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Award, Clock, Zap, BarChart, Users } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  { icon: <Shield size={28} color="#ea580c" />, title: "Quality Assurance", description: "Strict testing protocols and industry standards ensure every component meets the highest level of performance, safety, and reliability." },
  { icon: <Award size={28} color="#ea580c" />, title: "Certified Products", description: "Certified products that meet national and international quality standards. Tested and approved by recognised authorities." },
  { icon: <Clock size={28} color="#ea580c" />, title: "Long Warranty", description: "Long warranty on all our inverters, batteries, and energy solutions. Full support and peace of mind for many years." },
  { icon: <Zap size={28} color="#ea580c" />, title: "Energy Efficiency", description: "Advanced technology ensures every inverter and battery works at maximum efficiency, giving you more output with less waste." },
  { icon: <BarChart size={28} color="#ea580c" />, title: "Performance Monitoring", description: "Advanced monitoring tools track efficiency. Monitor real-time data to ensure systems are always working at their best." },
  { icon: <Users size={28} color="#ea580c" />, title: "Expert Support", description: "Skilled professionals ready to assist with product selection, system installation, and performance optimisation." },
];

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(".why-header", 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } }
      );

      // Cards staggered blur-fade-in
      gsap.fromTo(gridRef.current.children,
        { opacity: 0, x: -40, filter: "blur(10px)" },
        {
          opacity: 1, x: 0, filter: "blur(0px)",
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ padding: "100px clamp(1.5rem, 5vw, 4rem)", position: "relative" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        <div className="why-header" style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span style={{ color: "#ea580c", fontSize: "0.8rem", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700 }}>Why Choose Us</span>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, color: "#fff", margin: "1rem 0", textShadow: "0px 4px 16px rgba(0,0,0,0.8)" }}>
            Engineered for <span style={{ color: "#ea580c" }}>Excellence</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", maxWidth: "600px", margin: "0 auto", lineHeight: 1.6, fontSize: "1.05rem" }}>
            Involtics helps you pick the right inverter and battery while supporting you at every stage with smart solutions.
          </p>
        </div>

        <div 
          ref={gridRef} 
          style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
            gap: "1.5rem" 
          }}
        >
          {reasons.map((reason, idx) => (
            <div
              key={idx}
              style={{
                background: "rgba(255, 255, 255, 0.03)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "24px",
                padding: "2.5rem 2rem",
                transition: "transform 0.3s ease, background 0.3s ease, border-color 0.3s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.06)";
                e.currentTarget.style.borderColor = "rgba(234, 88, 12, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.03)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
              }}
            >
              <div style={{ 
                background: "rgba(255,255,255,0.05)", 
                width: "64px", height: "64px", 
                borderRadius: "16px", 
                display: "flex", alignItems: "center", justifyContent: "center", 
                marginBottom: "1.5rem",
                border: "1px solid rgba(255,255,255,0.1)"
              }}>
                {reason.icon}
              </div>
              <h3 style={{ color: "#fff", fontSize: "1.3rem", fontWeight: 700, marginBottom: "1rem", letterSpacing: "-0.02em" }}>
                {reason.title}
              </h3>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.95rem", lineHeight: 1.7 }}>
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}