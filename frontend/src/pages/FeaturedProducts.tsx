import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AnimatedBadge: React.FC<{ text: string }> = ({ text }) => {
  return (
    <div className="absolute top-4 left-4 z-20 group pointer-events-none">
      <div className="relative flex items-center justify-center">
        {/* Outer expanding/pulsing glow */}
        <div className="absolute inset-0 bg-orange-500 rounded-full opacity-40 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
        
        {/* Inner rotating gradient border */}
        <div className="absolute inset-[-2px] rounded-full bg-gradient-to-r from-orange-400 via-red-500 to-orange-400 opacity-70 animate-[spin_3s_linear_infinite]"></div>
        
        {/* Main solid badge */}
        <span className="relative bg-gradient-to-r from-orange-600 to-red-600 text-white text-[10px] font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-full shadow-lg whitespace-nowrap">
          ✨ {text}
        </span>
      </div>
    </div>
  );
};

const FeaturedProducts: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const products = [
    {
      id: 1,
      name: "Ongrid Inverter",
      category: "ONGRID",
      image: "https://utqllmdgnlcffnywvpub.supabase.co/storage/v1/object/public/product-images/3kw-g04-solar-inverter/3KW-G04.35.png",
      url: "/ongrid-inverter",
      description: "High performance ongrid inverters for all solutions.",
      isNew: false
    },
    {
      id: 2,
      name: "Hybrid Inverter",
      category: "HYBRID",
      image: "https://utqllmdgnlcffnywvpub.supabase.co/storage/v1/object/public/product-images/18-20kw-g05-solar-inverter/18-20KW-G05%20Involtics14.png",
      url: "/hybrid-inverter",
      description: "Smart hybrid inverters for energy-efficient systems.",
      isNew: false
    },
    {
      id: 5,
      name: "Inventa Series",
      category: "Inventa Invertor",
      isNew: true,
      image: "https://utqllmdgnlcffnywvpub.supabase.co/storage/v1/object/public/product-images/inventa-single-phase-10kw-hybrid-inverter/01_%20Front%20View%20(High%20Quality).png",
      url: "/products?category=InventaHybridSinglePhase",
      description: "Advanced hybrid inverter seamlessly switching between solar, battery, and grid."
    },
    {
      id: 3,
      name: "Lithium Batteries",
      category: "BATTERIES",
      image: "https://utqllmdgnlcffnywvpub.supabase.co/storage/v1/object/public/product-images/inb-48kwh-rack-mounted-lithium-battery.jpeg",
      url: "/products?category=LithiumBatteries",
      description: "High-quality lithium batteries for energy solutions.",
      isNew: false
    },
    {
      id: 4,
      name: "ESS",
      category: "ENERGY STORAGE",
      image: "https://utqllmdgnlcffnywvpub.supabase.co/storage/v1/object/public/product-images/ESS.jpeg",
      url: "/products?category=ESS",
      description: "Energy storage system for uninterrupted power.",
      isNew: false
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".featured-card",
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.12,
          duration: 0.8,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative pt-20 pb-16 bg-gray-50 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-70"></div>
      <div className="absolute -top-24 left-[10%] md:left-1/4 w-96 h-96 bg-orange-400/20 rounded-full blur-[100px] pointer-events-none animate-[pulse_4s_cubic-bezier(0.4,0,0.6,1)_infinite]" />
      <div className="absolute -top-10 right-[10%] md:right-1/4 w-96 h-96 bg-red-400/10 rounded-full blur-[100px] pointer-events-none animate-[pulse_6s_cubic-bezier(0.4,0,0.6,1)_infinite]" />

      <div className="container mx-auto px-4 relative z-10" ref={containerRef}>
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100/80 border border-orange-200 text-orange-700 text-sm font-bold tracking-wide uppercase mb-6 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-600"></span>
            </span>
            Empowering Your Future
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900 tracking-tight">Featured Products</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover our cutting-edge energy solutions designed for efficiency, reliability, and sustainability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {products.map((product) => (
            <Link
              key={product.id}
              to={product.url}
              className="featured-card relative flex flex-col bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-orange-500/20 group border border-gray-100"
            >
              {product.isNew && <AnimatedBadge text="New Release" />}
              <div className="relative h-56 flex items-center justify-center bg-gradient-to-b from-gray-50 to-white overflow-hidden p-6 border-b border-gray-50">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-110 drop-shadow-sm group-hover:drop-shadow-md"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider">{product.category}</span>
                <h3 className="text-xl font-bold mt-2 mb-3 group-hover:text-orange-600 transition-colors">{product.name}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">{product.description}</p>
                <div className="inline-flex items-center text-orange-600 font-medium group-hover:text-orange-700 transition-colors">
                  View Details →
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/products" className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 px-8 rounded-md transition-colors duration-300 shadow-lg hover:shadow-orange-500/30">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;