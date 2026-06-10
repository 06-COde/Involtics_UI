import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: "rgba(8, 8, 8, 0.9)", borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "5rem", paddingBottom: "2rem", color: "rgba(255,255,255,0.7)", fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 clamp(1.5rem, 5vw, 4rem)" }}>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "4rem", marginBottom: "4rem" }}>
          
          {/* Column 1: Company */}
          <div>
            <Link to="/" style={{ display: "inline-block", marginBottom: "1.5rem" }}>
              <img src="https://involtics.com/images/60mm%20logo.png" alt="Involtics Logo" style={{ height: "40px", objectFit: "contain" }} />
            </Link>
            <p style={{ lineHeight: 1.7, fontSize: "0.95rem", marginBottom: "2rem", maxWidth: "300px" }}>
              Specializing in advanced energy solutions, offering Solar Inverters, Lithium Batteries, and ESS Inverters. Powering a sustainable future with cutting-edge technology.
            </p>
            <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
              <a href="https://www.linkedin.com/company/involtics-india/" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.5)", transition: "color 0.2s" }} onMouseEnter={e => e.currentTarget.style.color="#ea580c"} onMouseLeave={e => e.currentTarget.style.color="rgba(255,255,255,0.5)"}><ExternalLink size={20} /></a>
              <a href="https://www.instagram.com/involticsindia" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.5)", transition: "color 0.2s" }} onMouseEnter={e => e.currentTarget.style.color="#ea580c"} onMouseLeave={e => e.currentTarget.style.color="rgba(255,255,255,0.5)"}><ExternalLink size={20} /></a>
            </div>
            <Link to="/complaint" style={{ display: "inline-block", background: "#ea580c", color: "#fff", padding: "0.6rem 1.2rem", borderRadius: "8px", textDecoration: "none", fontSize: "0.9rem", fontWeight: 600, transition: "opacity 0.2s" }} onMouseEnter={e => e.currentTarget.style.opacity = 0.8} onMouseLeave={e => e.currentTarget.style.opacity = 1}>
              Complaint Form
            </Link>
          </div>

          {/* Column 2: Links */}
          <div>
            <h3 style={{ color: "#fff", fontSize: "1.1rem", fontWeight: 600, marginBottom: "1.5rem" }}>Quick Links</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
              {["Home", "About Us", "Products", "Solutions", "Blogs", "Contact Us"].map((link) => (
                <li key={link}>
                  <Link to={link === "Home" ? "/" : `/${link.toLowerCase().replace(" ", "-")}`} style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none", fontSize: "0.95rem", transition: "color 0.2s" }} onMouseEnter={e => e.currentTarget.style.color="#fff"} onMouseLeave={e => e.currentTarget.style.color="rgba(255,255,255,0.6)"}>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 style={{ color: "#fff", fontSize: "1.1rem", fontWeight: 600, marginBottom: "1.5rem" }}>Contact Us</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                <MapPin size={20} color="#ea580c" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span style={{ fontSize: "0.95rem", lineHeight: 1.6 }}>Building no: D63,<br/>Noida sector - 80<br/>Uttar Pradesh 201305</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <Phone size={20} color="#ea580c" style={{ flexShrink: 0 }} />
                <a href="tel:+918448296958" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: "0.95rem" }}>+91 84482 96958</a>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <Mail size={20} color="#ea580c" style={{ flexShrink: 0 }} />
                <a href="mailto:info@involtics.com" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: "0.95rem" }}>info@involtics.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "2rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem", fontSize: "0.85rem" }}>
          <p style={{ margin: 0 }}>&copy; {currentYear} Involtics India LLP. All rights reserved.</p>
          
          <div style={{ display: "flex", gap: "2rem" }}>
            <Link to="/privacy-policy" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }} onMouseEnter={e => e.currentTarget.style.color="#fff"} onMouseLeave={e => e.currentTarget.style.color="rgba(255,255,255,0.5)"}>Privacy Policy</Link>
            <Link to="/terms-of-service" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }} onMouseEnter={e => e.currentTarget.style.color="#fff"} onMouseLeave={e => e.currentTarget.style.color="rgba(255,255,255,0.5)"}>Terms of Service</Link>
          </div>

          <p style={{ margin: 0 }}>
            Website powered by <a href="https://www.cyfrone.com" target="_blank" rel="noopener noreferrer" style={{ color: "#ea580c", textDecoration: "none", fontWeight: 600 }}>CyfrOne</a>
          </p>
        </div>

      </div>
    </footer>
  );
}