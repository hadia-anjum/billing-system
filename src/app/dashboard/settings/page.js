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
      <div className="h-full w-full flex items-center justify-center bg-slate-950 text-white">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-500/20 border-t-emerald-500"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-slate-950/20 no-scrollbar">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl font-outfit">SaaS Settings</h1>
        <p className="text-slate-400 text-sm mt-1">Configure your default SaaS receipt generation attributes.</p>
      </div>

      {saveStatus && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold py-3.5 px-6 rounded-2xl">
          {saveStatus}
        </div>
      )}

      {/* Form Card */}
      <div className="glass-card rounded-2xl p-6 max-w-2xl">
        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider flex items-center gap-1.5">
                <Building className="h-3 w-3" /> Company Name
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
                className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider flex items-center gap-1.5">
                <Globe className="h-3 w-3" /> Default Currency
              </label>
              <select
                value={defaultCurrency}
                onChange={(e) => setDefaultCurrency(e.target.value)}
                className="rounded-xl border border-white/5 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50 cursor-pointer"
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
              <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Receipt ID Prefix</label>
              <input
                type="text"
                value={receiptPrefix}
                onChange={(e) => setReceiptPrefix(e.target.value)}
                required
                className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider flex items-center gap-1.5">
                <Percent className="h-3 w-3" /> Standard Tax Rate (%)
              </label>
              <input
                type="number"
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
                min="0"
                max="100"
                step="0.1"
                className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Receipt Watermark Text</label>
            <input
              type="text"
              value={watermark}
              onChange={(e) => setWatermark(e.target.value)}
              className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Footer Disclaimer</label>
            <textarea
              value={footer}
              onChange={(e) => setFooter(e.target.value)}
              rows="3"
              className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50 resize-none"
            />
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 text-xs text-amber-400">
            <ShieldAlert className="h-4.5 w-4.5 flex-shrink-0" />
            <span>Changing the Receipt Prefix will only affect newly generated receipts. Existing records in database will preserve original numbering.</span>
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-6 py-3.5 text-xs font-bold text-slate-950 transition duration-200 cursor-pointer"
          >
            <Save className="h-4 w-4" /> Save System Config
          </button>
        </form>
      </div>
    </div>
  );
}
