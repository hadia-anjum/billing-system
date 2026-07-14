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

  // Clear session on load
  useEffect(() => {
    localStorage.removeItem('user');
  }, []);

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

      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }

      // Save user session in localStorage
      localStorage.setItem('user', JSON.stringify(data.user));
      router.push('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-[#070a13] via-[#090d19] to-[#05060d] text-slate-100 font-sans">
      
      {/* Luxurious ambient glows matching landing page UI */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] aspect-square rounded-full bg-purple-500/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] aspect-square rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-[430px] px-6 z-10 animate-[cardAppear_0.8s_cubic-bezier(0.16,1,0.3,1)_forwards]">
        
        {/* Luxury Glass Card matching Dashboard design */}
        <div className="relative overflow-hidden rounded-[28px] border border-white/5 bg-slate-950/20 px-8 py-10 md:py-12 shadow-2xl backdrop-blur-3xl">
          {/* Top light highlight */}
          <div className="absolute top-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

          {/* Header */}
          <div className="mb-8 text-left">
            <h1 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300 font-outfit">
              Welcome Back
            </h1>
            <p className="mt-2 text-xs font-medium text-slate-400">
              Welcome back please login to your account
            </p>
          </div>

          {error && (
            <div className="mb-5 text-center text-xs font-bold text-rose-300 bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            
            {/* Username Field */}
            <div className="relative flex items-center">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="User Name"
                required
                autoComplete="off"
                className="w-full rounded-xl border border-white/5 bg-white/[0.02] pl-4 pr-11 py-3.5 text-xs font-semibold text-white outline-none placeholder:text-slate-500 focus:border-purple-500/30 focus:bg-white/[0.04] transition-all duration-300 shadow-inner"
              />
              <User className="absolute right-4 h-4.5 w-4.5 text-slate-500 pointer-events-none" />
            </div>

            {/* Password Field */}
            <div className="relative flex items-center">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="w-full rounded-xl border border-white/5 bg-white/[0.02] pl-4 pr-11 py-3.5 text-xs font-semibold text-white outline-none placeholder:text-slate-500 focus:border-purple-500/30 focus:bg-white/[0.04] transition-all duration-300 shadow-inner"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 text-slate-500 hover:text-slate-400 cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 px-1">
              <label className="flex items-center gap-2 cursor-pointer select-none hover:text-white transition">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="h-3.5 w-3.5 rounded border border-white/10 bg-white/[0.02] accent-purple-600 cursor-pointer focus:ring-0"
                />
                Remember me
              </label>

              <a 
                href="#" 
                onClick={(e) => e.preventDefault()} 
                className="hover:underline hover:text-white transition"
              >
                Forgot password?
              </a>
            </div>

            {/* Premium Purple Button matching Landing Page CTA */}
            <button
              type="submit"
              disabled={isLoading}
              className="relative mt-4 flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-700 hover:shadow-lg hover:shadow-purple-500/20 py-3.5 text-xs font-bold text-white transition-all duration-300 hover:translate-y-[-1px] cursor-pointer disabled:opacity-75"
            >
              {isLoading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
              ) : (
                <span>Login</span>
              )}
            </button>

            {/* Footer */}
            <div className="mt-3 text-center text-xs text-slate-400">
              Don't have an account?{' '}
              <Link href="/register" className="font-bold text-white hover:underline ml-1">
                Signup
              </Link>
            </div>
          </form>

        </div>
      </div>
    </main>
  );
}
