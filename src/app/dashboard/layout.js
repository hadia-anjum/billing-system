'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  FileText, 
  Settings, 
  History, 
  LogOut, 
  Menu, 
  X, 
  User,
  PlusCircle
} from 'lucide-react';

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  const navItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Templates', path: '/dashboard/templates', icon: FileText },
    { name: 'Live Builder', path: '/dashboard/builder', icon: PlusCircle },
    { name: 'History', path: '/dashboard/history', icon: History },
    { name: 'Settings', path: '/dashboard/settings', icon: Settings },
  ];

  if (!user) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-950 text-white">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-500/20 border-t-emerald-500"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen bg-[#070b13] text-slate-100 overflow-hidden font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col bg-slate-950/80 border-r border-white/5 backdrop-blur-xl">
        {/* Sidebar Header */}
        <div className="h-16 flex items-center gap-3 px-6 border-b border-white/5">
          <svg viewBox="0 0 20.9 12.4" className="h-6 w-6 fill-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]">
            <path d="M18.9,1.6h-8.3C12.9-0.5,16.5-0.5,18.9,1.6z M18.9,10.8h-8.3C12.9,12.9,16.5,12.9,18.9,10.8z M12.3,7.1 c0-0.3,0.1-0.6,0.1-0.9c0-0.3,0-0.6-0.1-1l8.6,0c-0.1-0.6-0.3-1.2-0.5-1.7h-8.6C10.8,1.4,8.6,0,6.2,0C2.8,0,0,2.8,0,6.2 s2.8,6.2,6.2,6.2c2.5,0,4.6-1.4,5.6-3.5h8.6c0.3-0.6,0.5-1.2,0.5-1.8H12.3z"></path>
          </svg>
          <span className="font-extrabold tracking-wider bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">BILLING SYSTEM</span>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 list-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            return (
              <li key={item.name}>
                <Link
                  href={item.path}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition duration-200 ${
                    isActive 
                      ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/10 border-l-[3px] border-emerald-500 text-white' 
                      : 'text-slate-400 hover:bg-white/[0.03] hover:text-white'
                  }`}
                >
                  <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-emerald-400' : ''}`} />
                  {item.name}
                </Link>
              </li>
            );
          })}
        </nav>

        {/* Sidebar Footer / User Profile */}
        <div className="p-4 border-t border-white/5 bg-black/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-9 w-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-sm font-black text-emerald-400">
              {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
            </div>
            <div className="overflow-hidden">
              <h4 className="text-xs font-bold text-slate-200 truncate">{user.fullName}</h4>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{user.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 py-2.5 text-xs font-bold text-rose-400 hover:text-rose-300 transition duration-200 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="flex md:hidden flex-col w-full h-screen overflow-hidden">
        <header className="h-16 flex items-center justify-between px-6 bg-slate-950 border-b border-white/5 z-20">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 20.9 12.4" className="h-6 w-6 fill-emerald-500">
              <path d="M18.9,1.6h-8.3C12.9-0.5,16.5-0.5,18.9,1.6z M18.9,10.8h-8.3C12.9,12.9,16.5,12.9,18.9,10.8z M12.3,7.1 c0-0.3,0.1-0.6,0.1-0.9c0-0.3,0 0-0.1-1l8.6,0c-0.1-0.6-0.3-1.2-0.5-1.7h-8.6C10.8,1.4,8.6,0,6.2,0C2.8,0,0,2.8,0,6.2 s2.8,6.2,6.2,6.2c2.5,0,4.6-1.4,5.6-3.5h8.6c0.3-0.6,0.5-1.2,0.5-1.8H12.3z"></path>
            </svg>
            <span className="font-extrabold tracking-wider text-sm">BILLING SYSTEM</span>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="absolute inset-0 top-16 bg-slate-950 z-10 flex flex-col p-6 space-y-4">
            <nav className="flex-1 space-y-2 list-none">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.path;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition ${
                        isActive 
                          ? 'bg-emerald-500/10 text-emerald-400 border-l-[3px] border-emerald-500' 
                          : 'text-slate-400 hover:bg-white/[0.03] hover:text-white'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </nav>
            <div className="p-4 border-t border-white/5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-sm font-black text-emerald-400">
                  {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">{user.fullName}</h4>
                  <p className="text-[10px] font-bold text-slate-500 uppercase">{user.role}</p>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/5 py-3 text-sm font-bold text-rose-400 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        )}

        {/* Mobile Content wrapper */}
        <main className="flex-1 overflow-y-auto bg-transparent">
          {children}
        </main>
      </div>

      {/* Desktop Content wrapper */}
      <main className="hidden md:flex flex-1 flex-col overflow-hidden bg-transparent">
        {children}
      </main>
    </div>
  );
}
