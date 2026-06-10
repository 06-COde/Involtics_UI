import React from "react";

export default function PageShell({ title, text }) {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "transparent", // Allows animated background to show through
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "6rem 2rem",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          fontWeight: 800,
          color: "#fff",
          letterSpacing: "-0.03em",
          fontFamily: "'Inter', sans-serif",
          marginBottom: "1.5rem",
          textShadow: "0px 4px 16px rgba(0,0,0,0.8)", // Enhances readability against bright gradient
        }}
      >
        {title}
      </h1>
      <p
        style={{
          fontSize: "1rem",
          color: "rgba(255,255,255,0.85)", // Increased opacity for better contrast
          maxWidth: "44ch",
          lineHeight: 1.7,
          fontFamily: "'Inter', sans-serif",
          textShadow: "0px 2px 8px rgba(0,0,0,0.8)", // Enhances readability against bright gradient
        }}
      >
        {text}
      </p>
    </main>
  );
}