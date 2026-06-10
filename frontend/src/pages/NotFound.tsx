import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import gsap from 'gsap';

const NotFound: React.FC = () => {
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Floating animation for the 404 text
    gsap.to(textRef.current, {
      y: -20,
      duration: 1.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="text-center">
        <h1 ref={textRef} className="text-9xl font-bold text-orange-600 inline-block drop-shadow-xl">404</h1>
        <h2 className="text-3xl font-semibold mt-4 mb-6">Page Not Found</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link
          to="/"
          className="inline-flex items-center bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 px-6 rounded-md transition-transform duration-300 hover:scale-105 hover:shadow-xl"
        >
          <Home size={18} className="mr-2" /> Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;