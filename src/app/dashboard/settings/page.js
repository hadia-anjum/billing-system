'use client';

import React, { useState, useEffect } from 'react';
import { Save, ShieldAlert, Sparkles, Building, Globe, Percent } from 'lucide-react';

export default function Settings() {
  const [companyName, setCompanyName] = useState('Billing Corp');
  const [defaultCurrency, setDefaultCurrency] = useState('USD');
  const [receiptPrefix, setReceiptPrefix] = useState('WD-2026-');
  const [taxRate, setTaxRate] = useState(0);
  const [watermark, setWatermark] = useState('OFFICIAL RECEIPT');
  const [footer, setFooter] = useState('Thank you for choosing Billing Corp');

  const [isLoading, setIsLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/settings');
      if (res.ok) {
        const data = await res.json();
        setCompanyName(data.companyName || 'Billing Corp');
        setDefaultCurrency(data.defaultCurrency || 'USD');
        setReceiptPrefix(data.receiptPrefix || 'WD-2026-');
        setTaxRate(data.taxRate || 0);
        setWatermark(data.watermark || 'OFFICIAL');
        setFooter(data.footer || '');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaveStatus('');
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          defaultCurrency,
          receiptPrefix,
          taxRate: parseFloat(taxRate) || 0,
          watermark,
          footer,
          user: user?.username || 'admin'
        })
      });

      if (res.ok) {
        setSaveStatus('Settings updated successfully!');
        setTimeout(() => setSaveStatus(''), 3000);
      }
    } catch (err) {
      setSaveStatus('Failed to update settings');
    }
  };

  if (isLoading) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-[#FAF7F2]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#C4973B]/20 border-t-[#C4973B]"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 no-scrollbar" style={{ background: '#FAF7F2' }}>
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl font-outfit" style={{ color: '#1A1714' }}>SaaS Settings</h1>
        <p className="text-sm mt-1" style={{ color: '#9C9590' }}>Configure your default SaaS receipt generation attributes.</p>
      </div>

      {saveStatus && (
        <div className="text-xs font-bold py-3.5 px-6 rounded-2xl" style={{ background: 'rgba(58,138,92,0.1)', border: '1px solid rgba(58,138,92,0.2)', color: '#3A8A5C' }}>
          {saveStatus}
        </div>
      )}

      {/* Form Card */}
      <div className="rounded-2xl p-6 max-w-2xl" style={{ background: 'white', border: '1px solid #E8E0D6', boxShadow: '0 4px 16px rgba(26,23,20,0.04)' }}>
        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: '#C4973B' }}>
                <Building className="h-3 w-3" /> Company Name
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
                className="rounded-xl px-4 py-3 text-sm outline-none transition duration-200"
                style={{ background: '#FAF7F2', border: '1px solid #E8E0D6', color: '#1A1714' }}
                onFocus={(e) => { e.currentTarget.style.borderColor = '#C4973B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(196,151,59,0.08)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = '#E8E0D6'; e.currentTarget.style.boxShadow = 'none'; }}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: '#C4973B' }}>
                <Globe className="h-3 w-3" /> Default Currency
              </label>
              <select
                value={defaultCurrency}
                onChange={(e) => setDefaultCurrency(e.target.value)}
                className="rounded-xl px-4 py-3 text-sm outline-none cursor-pointer appearance-none pr-8 transition duration-200"
                style={{ 
                  background: '#FAF7F2', 
                  border: '1px solid #E8E0D6', 
                  color: '#1A1714',
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239C9590' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, 
                  backgroundRepeat: 'no-repeat', 
                  backgroundPosition: 'right 12px center'
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = '#C4973B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(196,151,59,0.08)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = '#E8E0D6'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <option value="USD">USD ($)</option>
                <option value="PKR">PKR (Rs)</option>
                <option value="EUR">EUR (€)</option>
                <option value="AED">AED (Dh)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#C4973B' }}>Receipt ID Prefix</label>
              <input
                type="text"
                value={receiptPrefix}
                onChange={(e) => setReceiptPrefix(e.target.value)}
                required
                className="rounded-xl px-4 py-3 text-sm outline-none transition duration-200"
                style={{ background: '#FAF7F2', border: '1px solid #E8E0D6', color: '#1A1714' }}
                onFocus={(e) => { e.currentTarget.style.borderColor = '#C4973B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(196,151,59,0.08)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = '#E8E0D6'; e.currentTarget.style.boxShadow = 'none'; }}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: '#C4973B' }}>
                <Percent className="h-3 w-3" /> Standard Tax Rate (%)
              </label>
              <input
                type="number"
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
                min="0"
                max="100"
                step="0.1"
                className="rounded-xl px-4 py-3 text-sm outline-none transition duration-200"
                style={{ background: '#FAF7F2', border: '1px solid #E8E0D6', color: '#1A1714' }}
                onFocus={(e) => { e.currentTarget.style.borderColor = '#C4973B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(196,151,59,0.08)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = '#E8E0D6'; e.currentTarget.style.boxShadow = 'none'; }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#C4973B' }}>Receipt Watermark Text</label>
            <input
              type="text"
              value={watermark}
              onChange={(e) => setWatermark(e.target.value)}
              className="rounded-xl px-4 py-3 text-sm outline-none transition duration-200"
              style={{ background: '#FAF7F2', border: '1px solid #E8E0D6', color: '#1A1714' }}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#C4973B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(196,151,59,0.08)'; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = '#E8E0D6'; e.currentTarget.style.boxShadow = 'none'; }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#C4973B' }}>Footer Disclaimer</label>
            <textarea
              value={footer}
              onChange={(e) => setFooter(e.target.value)}
              rows="3"
              className="rounded-xl px-4 py-3 text-sm outline-none resize-none transition duration-200"
              style={{ background: '#FAF7F2', border: '1px solid #E8E0D6', color: '#1A1714' }}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#C4973B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(196,151,59,0.08)'; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = '#E8E0D6'; e.currentTarget.style.boxShadow = 'none'; }}
            />
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl text-xs" style={{ background: 'rgba(196,151,59,0.08)', border: '1px solid rgba(196,151,59,0.15)', color: '#A67C30' }}>
            <ShieldAlert className="h-4.5 w-4.5 flex-shrink-0" />
            <span>Changing the Receipt Prefix will only affect newly generated receipts. Existing records in database will preserve original numbering.</span>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold text-white transition-all duration-300 cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #C4973B, #D4A94E)', boxShadow: '0 4px 16px rgba(196,151,59,0.2)' }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 6px 24px rgba(196,151,59,0.3)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 4px 16px rgba(196,151,59,0.2)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <Save className="h-4 w-4" /> Save System Config
          </button>
        </form>
      </div>
    </div>
  );
}
