'use client';

import React, { useState, useEffect } from 'react';

export default function SplashScreen({ children }) {
  const [showSplash, setShowSplash] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setShowSplash(false), 600);
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  if (!showSplash) return children;

  return (
    <>
      <div
        className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-opacity duration-600 ${
          fadeOut ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ background: 'linear-gradient(145deg, #FAF7F2 0%, #F3EDE4 50%, #EDE5D8 100%)' }}
      >
        {/* Warm ambient glows */}
        <div className="absolute top-[15%] left-[10%] w-[300px] h-[300px] rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ background: 'rgba(196, 151, 59, 0.08)' }}></div>
        <div className="absolute bottom-[15%] right-[10%] w-[350px] h-[350px] rounded-full blur-[130px] pointer-events-none animate-pulse" style={{ background: 'rgba(166, 124, 48, 0.06)' }}></div>

        {/* Logo */}
        <div className="flex flex-col items-center gap-7" style={{ animation: 'cardAppear 0.8s cubic-bezier(0.16,1,0.3,1) forwards' }}>
          <div className="relative">
            {/* Gold icon */}
            <div className="w-[72px] h-[72px] rounded-2xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #C4973B, #D4A94E)', boxShadow: '0 8px 30px rgba(196,151,59,0.25)' }}>
              <svg viewBox="0 0 24 24" className="w-9 h-9 text-white">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            {/* Rotating ring */}
            <div className="absolute -inset-3 rounded-3xl border-2 border-transparent animate-spin" style={{ borderTopColor: 'rgba(196, 151, 59, 0.35)', animationDuration: '2s' }}></div>
          </div>

          {/* Brand */}
          <div className="text-center space-y-2.5">
            <h1 className="text-2xl font-extrabold tracking-wider font-outfit" style={{ color: '#1A1714' }}>
              BILLING SYSTEM
            </h1>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: '#9C9590' }}>
              Enterprise SaaS Platform
            </p>
          </div>

          {/* Loading bar */}
          <div className="w-36 h-[3px] rounded-full overflow-hidden mt-2" style={{ background: 'rgba(196,151,59,0.12)' }}>
            <div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #C4973B, #D4A94E, #A67C30)',
                animation: 'loadBar 2.2s ease-in-out forwards'
              }}
            ></div>
          </div>
        </div>
      </div>

      <div className={fadeOut ? 'opacity-100' : 'opacity-0'}>
        {children}
      </div>
    </>
  );
}
