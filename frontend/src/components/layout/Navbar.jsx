import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, X, ChevronDown, ChevronRight, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  {
    label: "Products",
    to: "/products",
    dropdown: [
      {
        label: "Solar Ongrid Inverters",
        subItems: [
          { label: "Single Phase", to: "/products?category=OngridSinglePhase" },
          { label: "Three Phase", to: "/products?category=OngridThreePhase" },
        ]
      },
      {
        label: "Hybrid Inverters",
        subItems: [
          { label: "Single Phase", to: "/products?category=HybridSinglePhase" },
          { label: "Three Phase", to: "/products?category=HybridThreePhase" },
        ]
      },
      {
        label: "Inventa Series",
        subItems: [
          { label: "Single Phase", to: "/products?category=InventaHybridSinglePhase" },
          { label: "Three Phase (soon)", to: "/products?category=InventaHybridThreePhase" },
        ]
      },
      { label: "Lithium Batteries", to: "/products?category=LithiumBatteries" },
      { label: "ESS", to: "/products?category=ESS" },
    ],
  },
  { label: "Solutions", to: "/solutions" },
  { label: "Blogs", to: "/blogs" },
  { label: "Download", to: "/download" },
  { label: "Contact Us", to: "/contact" },
];

export default function Navbar() {
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const linksRef = useRef(null);
  const ctaRef = useRef(null);
  const mobileNavRef = useRef(null);

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileOpen(false);
    setMobileDropdownOpen(false);
  }, [location.pathname]);

  // GSAP for Mobile Menu sliding
  useEffect(() => {
    if (isMobileOpen) {
      gsap.to(mobileNavRef.current, { x: 0, duration: 0.5, ease: "power3.out" });
    } else {
      gsap.to(mobileNavRef.current, { x: "100%", duration: 0.4, ease: "power3.in" });
    }
  }, [isMobileOpen]);

  // Initial entrance after preloader
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      gsap.set(navRef.current, { y: -80, opacity: 0 });

      tl.to(navRef.current, { y: 0, opacity: 1, duration: 0.8 });
      tl.fromTo(
        logoRef.current,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.6 },
        "-=0.4"
      );
      tl.fromTo(
        linksRef.current?.querySelectorAll(".desktop-link"),
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, stagger: 0.07, duration: 0.5 },
        "-=0.3"
      );
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.4 },
        "-=0.2"
      );
      tl.fromTo(
        ".mobile-menu-btn",
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.4 },
        "-=0.2"
      );
    }, navRef);

    return () => ctx.revert();
  }, []);

  // ScrollTrigger — navbar gets frosted glass + shadow on scroll
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: "top+=80 top",
      onEnter: () => {
        gsap.to(navRef.current, {
          backgroundColor: "rgba(8, 8, 8, 0.85)", // Switched to a dark frosted glass for better universal mobile/desktop visibility
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
          duration: 0.4,
          ease: "power2.out",
        });
      },
      onLeaveBack: () => {
        gsap.to(navRef.current, {
          backgroundColor: "transparent",
          backdropFilter: "blur(0px)",
          borderBottom: "1px solid transparent",
          duration: 0.4,
          ease: "power2.out",
        });
      },
    });

    return () => st.kill();
  }, []);

  // Desktop Dropdown Animations
  const handleDropdownEnter = (e) => {
    const dropdown = e.currentTarget.querySelector('.desktop-dropdown');
    const sections = dropdown.querySelectorAll('.dropdown-section');
    
    gsap.killTweensOf([dropdown, sections]);
    gsap.to(dropdown, {
      opacity: 1,
      y: 0,
      pointerEvents: "auto",
      duration: 0.3,
      ease: "power3.out",
    });
    gsap.fromTo(sections, 
      { opacity: 0, x: -10 },
      { opacity: 1, x: 0, stagger: 0.05, duration: 0.3, ease: "power2.out", overwrite: "auto" }
    );
  };
  const handleDropdownLeave = (e) => {
    const dropdown = e.currentTarget.querySelector('.desktop-dropdown');
    const sections = dropdown.querySelectorAll('.dropdown-section');
    
    gsap.killTweensOf([dropdown, sections]);
    gsap.to(dropdown, {
      opacity: 0,
      y: 15,
      pointerEvents: "none",
      duration: 0.2,
      ease: "power3.in",
    });
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-6 md:px-10 lg:px-16 h-20 bg-transparent border-b border-transparent transition-none"
    >
      {/* Logo */}
      <div ref={logoRef} className="relative z-[1002] opacity-0 flex-shrink-0">
        <NavLink to="/" className="flex items-center outline-none">
          <img
            src="https://involtics.com/images/60mm%20logo.png"
            alt="Involtics Logo"
            className="h-8 md:h-10 object-contain drop-shadow-lg"
          />
        </NavLink>
      </div>

      {/* Nav links */}
      <div
        ref={linksRef}
        className="hidden lg:flex items-center gap-8 xl:gap-12"
      >
        {NAV_LINKS.map(({ label, to, dropdown }) => {
          if (dropdown) {
            return (
              <div
                key={to}
                className="relative desktop-link"
                onMouseEnter={handleDropdownEnter}
                onMouseLeave={handleDropdownLeave}
              >
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center text-[0.85rem] tracking-[0.04em] font-['Inter',sans-serif] capitalize transition-colors duration-200 ${
                      isActive ? "text-white font-medium" : "text-white/80 hover:text-white"
                    }`
                  }
                  style={{ textShadow: "0px 2px 6px rgba(0,0,0,0.8)" }}
                >
                  {label} <ChevronDown size={14} className="ml-1 mt-0.5" />
                </NavLink>
                
                {/* Main Animated Dropdown Menu */}
                <div
                  className="absolute top-full left-0 pt-6 desktop-dropdown opacity-0 pointer-events-none z-50"
                  style={{ transform: "translateY(15px)" }}
                >
                  <div className="w-64 bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl py-3 flex flex-col relative">
                    {/* Glow effect on border */}
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-60"></div>

                    {dropdown.map((item, idx) => (
                      <div key={idx} className="relative group/sub dropdown-section">
                        {item.subItems ? (
                          <>
                            {/* Parent Item with Right Arrow */}
                            <div className="flex items-center justify-between px-5 py-3 text-[0.9rem] text-gray-300 hover:text-white hover:bg-white/5 cursor-pointer transition-colors">
                              <span>{item.label}</span>
                              <ChevronRight size={14} className="text-gray-500 group-hover/sub:text-white transition-colors" />
                            </div>
                            
                            {/* Nested Flyout Menu (Opens to the right) */}
                            <div className="absolute top-0 left-full pl-[4px] opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-300 translate-x-2 group-hover/sub:translate-x-0 w-56 z-[60]">
                              {/* Invisible bridge for mouse hover */}
                              <div className="absolute inset-y-0 left-0 w-4 -translate-x-full"></div>
                              <div className="bg-[#111111]/98 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl py-2 flex flex-col overflow-hidden">
                                {item.subItems.map((sub) => (
                                  <Link key={sub.to} to={sub.to} className="group/link flex items-center justify-between px-5 py-2.5 text-[0.85rem] text-gray-400 hover:text-white hover:bg-orange-500/10 transition-colors">
                                    <span className="transform transition-transform duration-200 group-hover/link:translate-x-1">{sub.label}</span>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </>
                        ) : (
                          <Link
                            to={item.to}
                            className="flex items-center px-5 py-3 text-[0.9rem] text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                          >
                            {item.label}
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          }

          return (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `desktop-link inline-block text-[0.85rem] tracking-[0.04em] font-['Inter',sans-serif] capitalize transition-all duration-200 ${
                  isActive ? "text-white font-medium" : "text-white/80 hover:text-white hover:scale-105"
                }`
              }
              style={{ textShadow: "0px 2px 6px rgba(0,0,0,0.8)" }}
            >
              {label}
            </NavLink>
          );
        })}
      </div>

      {/* CTA */}
      <div ref={ctaRef} className="hidden lg:block flex-shrink-0" style={{ opacity: 0 }}>
        <button
          className="bg-white text-[#080808] px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide shadow-lg hover:scale-105 transition-transform duration-200"
        >
          Get Started
        </button>
      </div>

      {/* Mobile Toggle Button */}
      <div className="lg:hidden flex items-center z-[1000] flex-shrink-0 mobile-menu-btn opacity-0">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="text-white p-2 focus:outline-none"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Dark Overlay Background */}
      <div 
        className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-[1001] lg:hidden transition-opacity duration-300 ${isMobileOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={() => setIsMobileOpen(false)}
      ></div>

      {/* Mobile Menu Drawer */}
      <div
        ref={mobileNavRef}
        className="fixed inset-y-0 right-0 w-[85vw] max-w-[320px] bg-[#0a0a0a] border-l border-white/10 z-[1002] flex flex-col lg:hidden shadow-2xl h-screen"
        style={{ transform: "translateX(100%)" }}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5 shrink-0">
          <img src="https://involtics.com/images/60mm%20logo.png" alt="Involtics" className="h-7 object-contain" />
          <button onClick={() => setIsMobileOpen(false)} className="text-gray-400 hover:text-white p-2 focus:outline-none transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-2">
          {NAV_LINKS.map(({ label, to, dropdown }) => (
            <div key={to} className="border-b border-white/5 py-3">
              {dropdown ? (
                <>
                  <button
                    onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                    className="flex items-center justify-between w-full text-base font-medium text-white/90 hover:text-white outline-none"
                  >
                    {label}
                    <ChevronDown
                      size={20}
                      className={`transform transition-transform duration-300 ${mobileDropdownOpen ? "rotate-180 text-orange-500" : "text-gray-500"}`}
                    />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${mobileDropdownOpen ? "max-h-[800px] mt-4 opacity-100" : "max-h-0 opacity-0"}`}>
                    <div className="flex flex-col gap-5 pl-4 py-2 border-l border-white/10">
                      {dropdown.map((item, idx) => (
                        <div key={idx} className="flex flex-col gap-2">
                          {item.subItems ? (
                            <>
                              <span className="text-[11px] font-bold text-orange-500/90 uppercase tracking-widest">
                                {item.label}
                              </span>
                              <div className="flex flex-col gap-4 pl-3 border-l border-white/5 mt-1">
                                {item.subItems.map((sub) => (
                                  <Link key={sub.to} to={sub.to} className="text-sm text-gray-400 hover:text-white transition-colors">
                                    {sub.label}
                                  </Link>
                                ))}
                              </div>
                            </>
                          ) : (
                            <Link to={item.to} className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                              {item.label}
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <NavLink to={to} className="block text-base font-medium text-white/90 hover:text-white">
                  {label}
                </NavLink>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}