'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => { localStorage.removeItem('user'); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;
    setIsLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      localStorage.setItem('user', JSON.stringify(data.user));
      router.push('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-screen flex items-center justify-center relative overflow-hidden font-sans" style={{ background: 'linear-gradient(145deg, #FAF7F2 0%, #F3EDE4 50%, #EDE5D8 100%)' }}>
      
      {/* Subtle warm glows */}
      <div className="absolute top-[10%] right-[20%] w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none" style={{ background: 'rgba(196,151,59,0.06)' }}></div>
      <div className="absolute bottom-[10%] left-[15%] w-[350px] h-[350px] rounded-full blur-[100px] pointer-events-none" style={{ background: 'rgba(166,124,48,0.05)' }}></div>

      {/* Decorative gold line top */}
      <div className="absolute top-0 left-0 w-full h-[3px]" style={{ background: 'linear-gradient(90deg, transparent, #C4973B, #D4A94E, #C4973B, transparent)' }}></div>

      <div className="w-full max-w-[420px] px-6 z-10" style={{ animation: 'cardAppear 0.7s cubic-bezier(0.16,1,0.3,1) forwards' }}>
        
        {/* Brand header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4" style={{ background: 'linear-gradient(135deg, #C4973B, #D4A94E)', boxShadow: '0 6px 24px rgba(196,151,59,0.2)' }}>
            <svg viewBox="0 0 24 24" className="w-7 h-7 text-white">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 className="font-outfit text-xs font-bold tracking-[0.25em] uppercase" style={{ color: '#9C9590' }}>Billing System</h2>
        </div>

        {/* Card */}
        <div className="relative overflow-hidden rounded-2xl bg-white px-8 py-10 md:px-10 md:py-12" style={{ boxShadow: '0 8px 40px rgba(26,23,20,0.06)', border: '1px solid #E8E0D6' }}>
          
          {/* Top gold accent line */}
          <div className="absolute top-0 left-0 w-full h-[2px]" style={{ background: 'linear-gradient(90deg, transparent 10%, #C4973B 50%, transparent 90%)' }}></div>

          <div className="mb-8">
            <h1 className="text-[26px] font-bold tracking-tight font-outfit" style={{ color: '#1A1714' }}>Welcome Back</h1>
            <p className="mt-1.5 text-sm" style={{ color: '#9C9590' }}>Sign in to your account</p>
          </div>

          {error && (
            <div className="mb-6 text-center text-xs font-semibold p-3 rounded-xl" style={{ color: '#C75050', background: 'rgba(199,80,80,0.06)', border: '1px solid rgba(199,80,80,0.12)' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            
            {/* Username */}
            <div className="space-y-2">
              <label className="text-xs font-bold" style={{ color: '#1A1714' }}>Username</label>
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  required
                  autoComplete="off"
                  className="w-full rounded-xl pl-4 pr-11 py-3.5 text-sm outline-none transition-all duration-300"
                  style={{ 
                    background: '#FAF7F2', 
                    border: '1px solid #E8E0D6', 
                    color: '#1A1714',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#C4973B'; e.target.style.boxShadow = '0 0 0 3px rgba(196,151,59,0.08)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#E8E0D6'; e.target.style.boxShadow = 'none'; }}
                />
                <User className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#9C9590' }} />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-xs font-bold" style={{ color: '#1A1714' }}>Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-xl pl-4 pr-11 py-3.5 text-sm outline-none transition-all duration-300"
                  style={{ background: '#FAF7F2', border: '1px solid #E8E0D6', color: '#1A1714' }}
                  onFocus={(e) => { e.target.style.borderColor = '#C4973B'; e.target.style.boxShadow = '0 0 0 3px rgba(196,151,59,0.08)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#E8E0D6'; e.target.style.boxShadow = 'none'; }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer transition" style={{ color: '#9C9590' }}>
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-[11px]" style={{ color: '#9C9590' }}>
              <label className="flex items-center gap-2 cursor-pointer select-none hover:opacity-80 transition font-medium">
                <input type="checkbox" checked={rememberMe} onChange={() => setRememberMe(!rememberMe)} className="h-3.5 w-3.5 rounded cursor-pointer accent-[#C4973B]" />
                Remember me
              </label>
              <a href="#" onClick={(e) => e.preventDefault()} className="hover:opacity-80 transition font-medium" style={{ color: '#C4973B' }}>
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 flex w-full items-center justify-center rounded-xl py-3.5 text-sm font-bold text-white transition-all duration-300 cursor-pointer disabled:opacity-50"
              style={{ background: 'linear-gradient(135deg, #C4973B, #D4A94E)', boxShadow: '0 4px 16px rgba(196,151,59,0.2)' }}
              onMouseEnter={(e) => { e.target.style.boxShadow = '0 6px 24px rgba(196,151,59,0.3)'; e.target.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={(e) => { e.target.style.boxShadow = '0 4px 16px rgba(196,151,59,0.2)'; e.target.style.transform = 'translateY(0)'; }}
            >
              {isLoading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
              ) : (
                <span>Sign In</span>
              )}
            </button>

            <div className="mt-2 text-center text-xs" style={{ color: '#9C9590' }}>
              Don&apos;t have an account?{' '}
              <Link href="/register" className="font-bold ml-1 transition hover:opacity-80" style={{ color: '#C4973B' }}>
                Create Account
              </Link>
            </div>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center mt-6 text-[10px] font-medium" style={{ color: '#B5AFA8' }}>
          © 2024 Billing System · Enterprise SaaS Platform
        </p>
      </div>
    </main>
  );
}
