import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, MapPin, Briefcase } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);
  const [testimonials, setTestimonials] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  useEffect(() => {
    let isMounted = true;
    // Simulate API call to fetch testimonials
    const fetchTestimonials = async () => {
      try {
        setLoading(true);
        // Replace this with your actual API call
        const response = await new Promise((resolve) => setTimeout(() => {
          resolve([
            {
              idx: 0,
              id: "d290f1ee-6c54-4b01-90e6-d701748f0873",
              customer_name: "Rajesh Kumar",
              location: "Mumbai, Maharashtra",
              designation: "CEO",
              image_url: "storage/website-assets/testimonial-1.jpg",
              rating: 5,
              quote: "Involtics solar inverters have significantly improved our installation efficiency. The product quality and after-sales support are exceptional.",
              project_type: "Commercial",
              created_at: "2025-03-03 09:21:33.419294+00",
              updated_at: "2025-03-03 09:21:33.419294+00",
              published: true,
            },
            {
              idx: 1,
              id: "a1b2c3d4-e5f6-7890-1234-567890abcdef",
              customer_name: "Priya Sharma",
              location: "Bangalore, Karnataka",
              designation: "Project Manager",
              image_url: "storage/website-assets/testimonial-2.jpg",
              rating: 4,
              quote: "The energy storage systems from Involtics are robust and highly efficient. Their team provided excellent consultation and installation support.",
              project_type: "Residential",
              created_at: "2025-03-04 10:00:00.000000+00",
              updated_at: "2025-03-04 10:00:00.000000+00",
              published: true,
            },
            {
              idx: 2,
              id: "b2c3d4e5-f6a7-8901-2345-67890abcdef0",
              customer_name: "Amit Patel",
              location: "Ahmedabad, Gujarat",
              designation: "Factory Owner",
              image_url: "storage/website-assets/testimonial-3.jpg",
              rating: 5,
              quote: "Our factory's power backup has never been more reliable. Involtics' lithium batteries are top-notch and a great investment.",
              project_type: "Industrial",
              created_at: "2025-03-05 11:30:00.000000+00",
              updated_at: "2025-03-05 11:30:00.000000+00",
              published: true,
            },
          ]);
        }, 1500)); // Simulate 1.5 seconds delay for fetching
        
        if (isMounted) setTestimonials(response);
      } catch (err) {
        if (isMounted) setError(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchTestimonials();
    
    return () => {
      isMounted = false;
    };
  }, []);

  // Separate useEffect to run GSAP only AFTER data is loaded
  useEffect(() => {
    if (!loading && !error && testimonials.length > 0 && cardsRef.current && sectionRef.current) {
      const ctx = gsap.context(() => {
        // 3D Flip-up Stagger Animation
        gsap.fromTo(cardsRef.current.children,
          { opacity: 0, y: 100, rotationX: -25, scale: 0.9, filter: "blur(5px)" },
          {
            opacity: 1, y: 0, rotationX: 0, scale: 1, filter: "blur(0px)",
            stagger: 0.2,
            duration: 1,
            ease: "back.out(1.2)",
            scrollTrigger: { trigger: sectionRef.current, start: "top 75%" }
          }
        );
      }, sectionRef);
      return () => ctx.revert();
    }
  }, [loading, error, testimonials]);

  // Helper to render stars based on rating
  const renderStars = (rating) => (
    <div style={{ display: "flex", gap: "4px" }}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={16} fill={i < rating ? "#facc15" : "transparent"} color={i < rating ? "#facc15" : "rgba(255,255,255,0.2)"} />
      ))}
    </div>
  );

  return (
    <section ref={sectionRef} style={{ padding: "80px clamp(1.5rem, 5vw, 4rem)", position: "relative", perspective: "1000px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span style={{ color: "#ea580c", fontSize: "0.8rem", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700 }}>Testimonials</span>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, color: "#fff", margin: "1rem 0", textShadow: "0px 4px 16px rgba(0,0,0,0.8)" }}>
            What Our Clients Say
          </h2>
        </div>

        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
            {[...Array(3)].map((_, index) => (
              <div key={index} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "24px", padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "250px" }}>
                <div style={{ height: "20px", background: "rgba(255,255,255,0.1)", borderRadius: "4px", marginBottom: "1rem" }}></div>
                <div style={{ height: "80px", background: "rgba(255,255,255,0.1)", borderRadius: "4px", marginBottom: "2rem" }}></div>
                <div style={{ height: "40px", background: "rgba(255,255,255,0.1)", borderRadius: "4px" }}></div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div style={{ color: "red", textAlign: "center", padding: "2rem" }}>Error: {error.message}</div>
        ) : (
          <div 
            ref={cardsRef}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}
          >
            {testimonials.map((t) => (
              <div key={t.id} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "24px", padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                    {renderStars(t.rating)}
                    <span style={{ fontSize: "0.65rem", fontWeight: 700, color: "#ea580c", textTransform: "uppercase", letterSpacing: "0.1em", padding: "4px 12px", background: "rgba(234, 88, 12, 0.1)", borderRadius: "100px", border: "1px solid rgba(234, 88, 12, 0.2)" }}>{t.project_type}</span>
                  </div>
                  <blockquote style={{ color: "rgba(255,255,255,0.85)", fontSize: "1.05rem", lineHeight: 1.7, fontStyle: "italic", marginBottom: "2rem" }}>"{t.quote}"</blockquote>
                </div>
                
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "1.5rem" }}>
                  <p style={{ color: "#fff", fontWeight: 600, fontSize: "1rem", marginBottom: "0.25rem" }}>{t.customer_name}</p>
                  <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "8px" }}><Briefcase size={12}/> {t.designation} <span style={{opacity: 0.5}}>|</span> <MapPin size={12}/> {t.location}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}