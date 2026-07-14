'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, Eye, EyeOff, Clipboard } from 'lucide-react';

export default function Register() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('employee');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim() || !fullName.trim()) return;

    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, fullName, role })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      setSuccess('Account created successfully! Redirecting to login...');
      setTimeout(() => {
        router.push('/login');
      }, 1500);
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

          <div className="mb-7">
            <h1 className="text-[26px] font-bold tracking-tight font-outfit" style={{ color: '#1A1714' }}>Create Account</h1>
            <p className="mt-1.5 text-sm" style={{ color: '#9C9590' }}>Register for a new account</p>
          </div>

          {error && (
            <div className="mb-5 text-center text-xs font-semibold p-3 rounded-xl" style={{ color: '#C75050', background: 'rgba(199,80,80,0.06)', border: '1px solid rgba(199,80,80,0.12)' }}>
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 text-center text-xs font-semibold p-3 rounded-xl" style={{ color: '#3A8A5C', background: 'rgba(58,138,92,0.06)', border: '1px solid rgba(58,138,92,0.12)' }}>
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-xs font-bold" style={{ color: '#1A1714' }}>Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-xl pl-4 pr-11 py-3.5 text-sm outline-none transition-all duration-300"
                  style={{ background: '#FAF7F2', border: '1px solid #E8E0D6', color: '#1A1714' }}
                  onFocus={(e) => { e.target.style.borderColor = '#C4973B'; e.target.style.boxShadow = '0 0 0 3px rgba(196,151,59,0.08)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#E8E0D6'; e.target.style.boxShadow = 'none'; }}
                />
                <Clipboard className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#9C9590' }} />
              </div>
            </div>

            {/* Username */}
            <div className="space-y-2">
              <label className="text-xs font-bold" style={{ color: '#1A1714' }}>Username</label>
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Choose a username"
                  required
                  autoComplete="off"
                  className="w-full rounded-xl pl-4 pr-11 py-3.5 text-sm outline-none transition-all duration-300"
                  style={{ background: '#FAF7F2', border: '1px solid #E8E0D6', color: '#1A1714' }}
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
                  placeholder="Create a password"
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

            {/* Role */}
            <div className="space-y-2">
              <label className="text-xs font-bold" style={{ color: '#1A1714' }}>Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl px-4 py-3.5 text-sm outline-none cursor-pointer transition-all duration-300 appearance-none"
                style={{ background: '#FAF7F2', border: '1px solid #E8E0D6', color: '#1A1714', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239C9590' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center' }}
                onFocus={(e) => { e.target.style.borderColor = '#C4973B'; e.target.style.boxShadow = '0 0 0 3px rgba(196,151,59,0.08)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#E8E0D6'; e.target.style.boxShadow = 'none'; }}
              >
                <option value="admin">Admin (Full Permissions)</option>
                <option value="manager">Manager (View + Edit)</option>
                <option value="employee">Employee (Generate only)</option>
              </select>
            </div>

            {/* Register Button */}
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
                <span>Create Account</span>
              )}
            </button>

            <div className="mt-1 text-center text-xs" style={{ color: '#9C9590' }}>
              Already have an account?{' '}
              <Link href="/login" className="font-bold ml-1 transition hover:opacity-80" style={{ color: '#C4973B' }}>
                Sign In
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
