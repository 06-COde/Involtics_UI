import React from 'react';

export default function AnimatedBackground() {
  return (
    <>
      <style>{`
        @keyframes gradientAnimation {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: -1,
          // A dynamic gradient featuring majorly orange-600 and a mixture of bluish shades over a dark base
          background: 'linear-gradient(245deg, #ea580c, #080808, #1d4ed8, #c2410c)',
          backgroundSize: '400% 400%',
          animation: 'gradientAnimation 20s ease infinite',
          overflow: 'hidden',
        }}
      />
    </>
  );
}