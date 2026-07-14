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
  PlusCircle
} from 'lucide-react';

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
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
      <div className="h-screen w-screen flex items-center justify-center bg-[#FAF7F2]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#C4973B]/20 border-t-[#C4973B]"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen bg-[#FAF7F2] text-[#1A1714] overflow-hidden font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r backdrop-blur-xl z-20" style={{ background: '#1A1714', borderColor: '#2A241E' }}>
        {/* Sidebar Header */}
        <div className="h-16 flex items-center gap-3 px-6 border-b" style={{ borderColor: '#2A241E' }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #C4973B, #D4A94E)' }}>
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-white">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-extrabold tracking-wider font-outfit" style={{ color: '#E8E0D6' }}>BILLING</span>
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
                  className="flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition duration-200"
                  style={{
                    background: isActive ? 'rgba(196,151,59,0.12)' : 'transparent',
                    borderLeft: isActive ? '3px solid #C4973B' : '3px solid transparent',
                    color: isActive ? '#FFFFFF' : '#8A8478',
                  }}
                  onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#E8E0D6'; }}
                  onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#8A8478'; }}
                >
                  <Icon className="h-4.5 w-4.5" style={{ color: isActive ? '#C4973B' : 'currentColor' }} />
                  {item.name}
                </Link>
              </li>
            );
          })}
        </nav>

        {/* Sidebar Footer / User Profile */}
        <div className="p-4 border-t" style={{ borderColor: '#2A241E', background: 'rgba(0,0,0,0.1)' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-9 w-9 rounded-xl flex items-center justify-center text-sm font-black" style={{ background: 'rgba(196,151,59,0.1)', border: '1px solid rgba(196,151,59,0.25)', color: '#C4973B' }}>
              {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
            </div>
            <div className="overflow-hidden">
              <h4 className="text-xs font-bold truncate" style={{ color: '#E8E0D6' }}>{user.fullName}</h4>
              <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#8A8478' }}>{user.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition duration-200 cursor-pointer"
            style={{ border: '1px solid rgba(199,80,80,0.2)', background: 'rgba(199,80,80,0.05)', color: '#C75050' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(199,80,80,0.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(199,80,80,0.05)'; }}
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="flex md:hidden flex-col w-full h-screen overflow-hidden">
        <header className="h-16 flex items-center justify-between px-6 border-b z-20" style={{ background: '#1A1714', borderColor: '#2A241E' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #C4973B, #D4A94E)' }}>
              <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-white">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="font-extrabold tracking-wider text-sm font-outfit" style={{ color: '#E8E0D6' }}>BILLING</span>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="h-10 w-10 flex items-center justify-center rounded-xl cursor-pointer"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="absolute inset-0 top-16 z-10 flex flex-col p-6 space-y-4" style={{ background: '#1A1714' }}>
            <nav className="flex-1 space-y-2 list-none">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.path;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition"
                      style={{
                        background: isActive ? 'rgba(196,151,59,0.1)' : 'transparent',
                        borderLeft: isActive ? '3px solid #C4973B' : '3px solid transparent',
                        color: isActive ? '#C4973B' : '#8A8478',
                      }}
                    >
                      <Icon className="h-4.5 w-4.5" />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </nav>
            <div className="p-4 border-t flex flex-col gap-4" style={{ borderColor: '#2A241E' }}>
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl flex items-center justify-center text-sm font-black" style={{ background: 'rgba(196,151,59,0.1)', border: '1px solid rgba(196,151,59,0.25)', color: '#C4973B' }}>
                  {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
                </div>
                <div>
                  <h4 className="text-xs font-bold" style={{ color: '#E8E0D6' }}>{user.fullName}</h4>
                  <p className="text-[10px] font-bold uppercase" style={{ color: '#8A8478' }}>{user.role}</p>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold cursor-pointer"
                style={{ border: '1px solid rgba(199,80,80,0.2)', background: 'rgba(199,80,80,0.05)', color: '#C75050' }}
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        )}

        {/* Mobile Content wrapper */}
        <main className="flex-1 overflow-y-auto bg-transparent relative z-0">
          {children}
        </main>
      </div>

      {/* Desktop Content wrapper */}
      <main className="hidden md:flex flex-1 flex-col overflow-hidden bg-transparent relative z-0">
        {children}
      </main>
    </div>
  );
}
