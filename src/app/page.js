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
    <div className="min-h-screen flex flex-col bg-[#070a13] text-slate-100 relative overflow-hidden font-sans">
      {/* Ambient background glow elements */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] aspect-square rounded-full bg-purple-500/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] aspect-square rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none"></div>
      
      {/* Top Navbar */}
      <header className="h-20 flex items-center justify-between px-6 md:px-12 border-b border-white/5 bg-slate-950/20 backdrop-blur-xl z-10">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 20.9 12.4" className="h-7 w-7 fill-emerald-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]">
            <path d="M18.9,1.6h-8.3C12.9-0.5,16.5-0.5,18.9,1.6z M18.9,10.8h-8.3C12.9,12.9,16.5,12.9,18.9,10.8z M12.3,7.1 c0-0.3,0.1-0.6,0.1-0.9c0-0.3,0 0-0.1-1l8.6,0c-0.1-0.6-0.3-1.2-0.5-1.7h-8.6C10.8,1.4,8.6,0,6.2,0C2.8,0,0,2.8,0,6.2 s2.8,6.2,6.2,6.2c2.5,0,4.6-1.4,5.6-3.5h8.6c0.3-0.6,0.5-1.2,0.5-1.8H12.3z"></path>
          </svg>
          <span className="font-extrabold text-lg tracking-wider bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">BILLING SYSTEM</span>
        </div>

        <div className="flex items-center gap-4">
          <Link 
            href="/login" 
            className="rounded-xl border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition duration-200"
          >
            Sign In
          </Link>
          <Link 
            href="/register" 
            className="hidden sm:inline-flex rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:shadow-lg hover:shadow-purple-500/25 px-5 py-2.5 text-xs font-bold text-white transition duration-200"
          >
            Register
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-16 md:py-24 z-10 max-w-5xl mx-auto space-y-10">
        
        {/* Animated Feature Tag */}
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/5 px-4 py-1.5 text-xs font-bold text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.1)]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Next-Generation SaaS Billing Platform</span>
        </div>

        {/* Hero Title */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 font-outfit">
            Withdrawal Receipt<br />
            <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
              Easy way to generate billing
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-400 leading-relaxed font-medium">
            Generate, verify, and export high-fidelity withdrawal receipts on a secured MongoDB ledger. Powered by a live Canva-style editor, instant QR validation, and AI document scanning.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
          <Link 
            href="/login" 
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-700 hover:shadow-xl hover:shadow-purple-500/30 px-8 py-4.5 text-sm font-bold text-white transition-all duration-300 hover:translate-y-[-1px]"
          >
            Get Started <ArrowRight className="h-4 w-4" />
          </Link>
          <Link 
            href="/verify/WD-2026-00001" 
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-2xl border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 px-8 py-4.5 text-sm font-bold text-slate-300 hover:text-white transition duration-200"
          >
            Verify a Receipt
          </Link>
        </div>

        {/* Abstract Floating UI Mockup */}
        <div className="relative w-full max-w-4xl mt-12 rounded-3xl border border-white/5 bg-slate-900/10 p-4 shadow-2xl backdrop-blur-3xl overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 via-transparent to-emerald-500/5 pointer-events-none"></div>
          
          {/* Top window headers */}
          <div className="flex items-center justify-between border-b border-white/5 pb-3 px-4 mb-4">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-rose-500/30"></span>
              <span className="h-3 w-3 rounded-full bg-amber-500/30"></span>
              <span className="h-3 w-3 rounded-full bg-emerald-500/30"></span>
            </div>
            <div className="rounded-lg bg-white/5 px-24 py-1 text-[10px] text-slate-500 font-bold border border-white/5">
              dashboard.billing-system.com
            </div>
            <div className="w-12"></div>
          </div>

          {/* Dummy dashboard preview blocks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left p-2">
            <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-5 space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Billing Volume</span>
              <h3 className="text-2xl font-black text-white">$14,250.00</h3>
              <p className="text-[9px] font-bold text-emerald-400">+12% from last week</p>
            </div>
            <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-5 space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Active Templates</span>
              <h3 className="text-2xl font-black text-white">117 Layout Presets</h3>
              <p className="text-[9px] font-bold text-purple-400">Canva-style Live Sync</p>
            </div>
            <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-5 space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Secured Verification</span>
              <h3 className="text-2xl font-black text-white">Ledger QR Audit</h3>
              <p className="text-[9px] font-bold text-emerald-400">Validations Verified</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-xs text-slate-500 border-t border-white/5 bg-slate-950/20 z-10">
        &copy; {new Date().getFullYear()} Billing System. Crafted for high-fidelity SaaS billing operations.
      </footer>
    </div>
  );
}
