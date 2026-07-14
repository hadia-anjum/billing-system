'use client';

import React from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  FileText, 
  TrendingUp, 
  Zap, 
  CheckCircle2 
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden font-sans" style={{ background: '#FAF7F2' }}>
      
      {/* Subtle warm glows */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] aspect-square rounded-full blur-[120px] pointer-events-none" style={{ background: 'rgba(196,151,59,0.05)' }}></div>
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] aspect-square rounded-full blur-[120px] pointer-events-none" style={{ background: 'rgba(166,124,48,0.04)' }}></div>
      
      {/* Top gold accent line */}
      <div className="absolute top-0 left-0 w-full h-[3px] z-50" style={{ background: 'linear-gradient(90deg, transparent, #C4973B, #D4A94E, #C4973B, transparent)' }}></div>

      {/* Top Navbar */}
      <header className="h-20 flex items-center justify-between px-6 md:px-12 z-10" style={{ borderBottom: '1px solid #E8E0D6', background: 'rgba(250,247,242,0.85)', backdropFilter: 'blur(16px)' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #C4973B, #D4A94E)' }}>
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-white">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-extrabold text-lg tracking-wider font-outfit" style={{ color: '#1A1714' }}>BILLING SYSTEM</span>
        </div>

        <div className="flex items-center gap-3">
          <Link 
            href="/login" 
            className="rounded-xl px-5 py-2.5 text-xs font-bold transition duration-200"
            style={{ border: '1px solid #E8E0D6', color: '#1A1714', background: 'white' }}
          >
            Sign In
          </Link>
          <Link 
            href="/register" 
            className="hidden sm:inline-flex rounded-xl px-5 py-2.5 text-xs font-bold text-white transition duration-200"
            style={{ background: 'linear-gradient(135deg, #C4973B, #D4A94E)', boxShadow: '0 4px 16px rgba(196,151,59,0.2)' }}
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-16 md:py-24 z-10 max-w-5xl mx-auto space-y-10">
        
        {/* Feature Tag */}
        <div className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold" style={{ background: 'rgba(196,151,59,0.08)', color: '#C4973B', border: '1px solid rgba(196,151,59,0.15)' }}>
          <Sparkles className="h-3.5 w-3.5" />
          Enterprise-Grade Receipt Management
        </div>

        {/* Heading */}
        <div className="space-y-5 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight font-outfit" style={{ color: '#1A1714' }}>
            Professional Billing
            <br />
            <span className="font-playfair italic text-gold-gradient">Made Effortless</span>
          </h1>
          <p className="text-base md:text-lg max-w-xl mx-auto leading-relaxed" style={{ color: '#6B6560' }}>
            Create stunning receipts from 117 premium templates. Generate, customize, download & manage — all in one powerful platform.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link 
            href="/register" 
            className="group flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-bold text-white transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #C4973B, #D4A94E)', boxShadow: '0 6px 24px rgba(196,151,59,0.2)' }}
          >
            Start Free Trial
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-bold transition-all duration-200"
            style={{ color: '#1A1714', border: '1px solid #E8E0D6', background: 'white' }}
          >
            View Demo
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-4">
          {[
            { label: 'Templates', value: '117+' },
            { label: 'Active Users', value: '2K+' },
            { label: 'Uptime', value: '99.9%' },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center">
              <span className="text-2xl font-extrabold font-outfit" style={{ color: '#C4973B' }}>{s.value}</span>
              <span className="text-[11px] font-bold uppercase tracking-wider mt-1" style={{ color: '#9C9590' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </main>

      {/* Features Grid */}
      <section className="px-6 md:px-12 pb-20 max-w-6xl mx-auto z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] mb-3" style={{ color: '#C4973B' }}>What We Offer</p>
          <h2 className="text-2xl md:text-3xl font-bold font-outfit" style={{ color: '#1A1714' }}>Powerful Features</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: FileText, title: '117 Premium Templates', desc: 'Bank, Crypto, ATM, Transfer and business receipt templates ready to customize.' },
            { icon: Zap, title: 'Live Receipt Builder', desc: 'Real-time preview as you fill in details. What you see is what you get.' },
            { icon: ShieldCheck, title: 'QR Verification', desc: 'Every receipt includes a unique QR code for instant authenticity verification.' },
            { icon: TrendingUp, title: 'Analytics Dashboard', desc: 'Track generation metrics, user activity and receipt history with visual charts.' },
            { icon: Sparkles, title: 'AI-Powered Scan', desc: 'Upload existing receipts and auto-fill fields using intelligent OCR scanning.' },
            { icon: CheckCircle2, title: 'Export & Print', desc: 'Download as high-quality PDF or print directly with one click.' },
          ].map((f, i) => (
            <div 
              key={i} 
              className="group p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1"
              style={{ 
                background: 'white', 
                border: '1px solid #E8E0D6', 
                boxShadow: '0 2px 12px rgba(26,23,20,0.04)',
              }}
            >
              <div className="h-11 w-11 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(196,151,59,0.08)' }}>
                <f.icon className="h-5 w-5" style={{ color: '#C4973B' }} />
              </div>
              <h3 className="text-sm font-bold mb-2 font-outfit" style={{ color: '#1A1714' }}>{f.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: '#6B6560' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dark CTA Section */}
      <section className="relative overflow-hidden py-20 px-6" style={{ background: '#1A1714' }}>
        <div className="absolute top-0 left-0 w-full h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, rgba(196,151,59,0.3), transparent)' }}></div>
        <div className="max-w-3xl mx-auto text-center z-10 relative">
          <h2 className="text-2xl md:text-4xl font-bold mb-4 font-outfit text-white">
            Ready to Get Started?
          </h2>
          <p className="text-sm mb-8" style={{ color: '#8A8478' }}>
            Join thousands of businesses using our platform to streamline their billing operations.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-bold text-white transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #C4973B, #D4A94E)', boxShadow: '0 6px 24px rgba(196,151,59,0.25)' }}
          >
            Create Your Account
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center" style={{ background: '#1A1714', borderTop: '1px solid #2A241E' }}>
        <p className="text-[11px] font-medium" style={{ color: '#6B6560' }}>
          © 2024 Billing System · Enterprise SaaS Platform · All Rights Reserved
        </p>
      </footer>
    </div>
  );
}
