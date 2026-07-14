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
    <main className="min-h-screen w-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-[#070a13] via-[#090d19] to-[#05060d] text-slate-100 font-sans">
      
      {/* Luxurious ambient glows matching landing page UI */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] aspect-square rounded-full bg-purple-500/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] aspect-square rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-[430px] px-6 z-10 animate-[cardAppear_0.8s_cubic-bezier(0.16,1,0.3,1)_forwards]">
        
        {/* Luxury Glass Card matching Dashboard design */}
        <div className="relative overflow-hidden rounded-[28px] border border-white/5 bg-slate-950/20 px-8 py-8 md:py-10 shadow-2xl backdrop-blur-3xl">
          
          {/* Header */}
          <div className="mb-6 text-left">
            <h1 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300 font-outfit">
              Register
            </h1>
            <p className="mt-2 text-xs font-medium text-slate-400">
              Create an account for the SaaS Billing System
            </p>
          </div>

          {error && (
            <div className="mb-4 text-center text-xs font-bold text-rose-300 bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 text-center text-xs font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl">
              {success}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            
            {/* Full Name Field */}
            <div className="relative flex items-center">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                required
                className="w-full rounded-xl border border-white/5 bg-white/[0.02] pl-4 pr-11 py-3.5 text-xs font-semibold text-white outline-none placeholder:text-slate-500 focus:border-purple-500/30 focus:bg-white/[0.04] transition-all duration-300 shadow-inner"
              />
              <Clipboard className="absolute right-4 h-4.5 w-4.5 text-slate-500 pointer-events-none" />
            </div>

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

            {/* Role Field */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="role" className="text-[10px] font-bold text-white uppercase tracking-wider pl-1">
                Role Type
              </label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-slate-900/60 hover:bg-slate-900/80 px-4 py-3.5 text-xs font-semibold text-white outline-none focus:border-purple-500/30 cursor-pointer shadow-sm"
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
              className="relative mt-2 flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-700 hover:shadow-lg hover:shadow-purple-500/20 py-3.5 text-xs font-bold text-white transition-all duration-300 hover:translate-y-[-1px] cursor-pointer disabled:opacity-75"
            >
              {isLoading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
              ) : (
                <span>Register</span>
              )}
            </button>

            {/* Footer */}
            <div className="mt-3 text-center text-xs text-slate-400">
              Already have an account?{' '}
              <Link href="/login" className="font-bold text-white hover:underline ml-1">
                Signup
              </Link>
            </div>
          </form>

        </div>
      </div>
    </main>
  );
}
