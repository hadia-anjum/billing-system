'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Save, 
  Printer, 
  Download, 
  RefreshCw,
  Sparkles,
  Wifi,
  Battery,
  Clock,
  CheckCircle,
  FileCheck,
  BellRing
} from 'lucide-react';
import ReceiptPhone from '../../components/ReceiptTemplates';
import QRCode from 'qrcode';
import confetti from 'canvas-confetti';

// Default bank logo base64 placeholders for full demonstration capability
const BANK_LOGOS = {
  meezan: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="113" height="113" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="%231e3a8a"/><circle cx="50" cy="50" r="25" fill="%2310b981"/><path d="M40,50 L60,50 M50,40 L50,60" stroke="white" stroke-width="8"/></svg>',
  hbl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="113" height="113" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="%23047857"/><polygon points="20,80 50,20 80,80" fill="%23fbbf24"/></svg>',
  ubl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="113" height="113" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="%231d4ed8"/><path d="M30,30 H70 V70 H30 Z" fill="white"/></svg>',
  mcb: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="113" height="113" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="%23b45309"/><circle cx="50" cy="50" r="30" fill="white"/></svg>'
};

const CURRENCY_SYMBOLS = {
  USD: '$',
  PKR: 'Rs',
  EUR: '€',
  AED: 'Dh',
  GBP: '£'
};

function BuilderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateId = searchParams.get('template') || '1';
  const editId = searchParams.get('edit');

  const [refNo, setRefNo] = useState('REF #: 104660554169');
  const [amount, setAmount] = useState('16.36');
  const [fromAccountName, setFromAccountName] = useState('Chequing');
  const [fromAccountNumber, setFromAccountNumber] = useState('6438997');
  const [fromAccountBalance, setFromAccountBalance] = useState('521.76');
  const [to, setTo] = useState('One-time contacts');
  const [email, setEmail] = useState('jasonseeweng0411@gmail.com');
  const [transferDate, setTransferDate] = useState('Aug 01, 2023');
  const [expiryDate, setExpiryDate] = useState('Aug 31, 2023');

  // Custom configurations
  const [currency, setCurrency] = useState('USD');
  const [bankBrand, setBankBrand] = useState('meezan');
  const [logoUrl, setLogoUrl] = useState(BANK_LOGOS.meezan);
  const [status, setStatus] = useState('success'); // 'success' vs 'draft'

  // Device status state
  const [batteryPercent, setBatteryPercent] = useState(50);
  const [showBattery, setShowBattery] = useState(true);
  const [networkBars, setNetworkBars] = useState(4);
  const [connectionType, setConnectionType] = useState('wifi'); 
  const [time, setTime] = useState('9:34');

  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  
  // Notification toast state
  const [notification, setNotification] = useState('');
  const [user, setUser] = useState(null);

  const currencySymbol = CURRENCY_SYMBOLS[currency] || '$';

  // Swap bank logo on brand change
  useEffect(() => {
    if (BANK_LOGOS[bankBrand]) {
      setLogoUrl(BANK_LOGOS[bankBrand]);
    }
  }, [bankBrand]);

  // Check login user session
  useEffect(() => {
    const sessionUser = localStorage.getItem('user');
    if (sessionUser) {
      setUser(JSON.parse(sessionUser));
    }
  }, []);

  // Load existing receipt if editing
  useEffect(() => {
    if (editId) {
      async function loadReceipt() {
        try {
          const res = await fetch(`/api/receipts/${editId}`);
          if (res.ok) {
            const data = await res.json();
            setRefNo(data.refNo || '');
            
            // Clean amount symbols if present
            const cleanAmt = data.amount.replace(/[^0-9.]/g, '');
            setAmount(cleanAmt || '16.36');
            
            setFromAccountName(data.fromAccountName || '');
            setFromAccountNumber(data.fromAccountNumber || '');
            
            const cleanBal = data.fromAccountBalance.replace(/[^0-9.]/g, '');
            setFromAccountBalance(cleanBal || '521.76');
            
            setTo(data.to || '');
            setEmail(data.email || '');
            setTransferDate(data.transferDate || '');
            setExpiryDate(data.expiryDate || '');
            setTime(data.time || '9:34');
            setCurrency(data.currency || 'USD');
            setStatus(data.status || 'success');
            setBankBrand(data.bankBrand || 'meezan');

            // Generate QR code for editing
            const qrData = await QRCode.toDataURL(`http://localhost:8000/verify/${editId}`);
            setQrCodeUrl(qrData);
          }
        } catch (e) {
          console.error(e);
        }
      }
      loadReceipt();
    } else {
      const randomRef = 'REF #: ' + Math.floor(100000000000 + Math.random() * 900000000000);
      setRefNo(randomRef);
    }
  }, [editId]);

  // Trigger floating notifications
  const triggerNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  // Handle Save
  const handleSave = async (customStatus = 'success') => {
    setIsSaving(true);
    try {
      const receiptId = editId || 'WD-2026-' + Math.floor(10000 + Math.random() * 90000);
      
      // Generate QR Code dynamically
      const qrData = await QRCode.toDataURL(`http://localhost:8000/verify/${receiptId}`);
      setQrCodeUrl(qrData);

      const payload = {
        id: receiptId,
        name: 'Withdrawal Receipt',
        amount: `${currencySymbol} ${amount}`,
        date: transferDate,
        status: customStatus,
        refNo,
        fromAccountName,
        fromAccountNumber,
        fromAccountBalance: `${currencySymbol}${fromAccountBalance}`,
        to,
        email,
        expiryDate,
        time,
        currency,
        bankBrand,
        user: user?.username || 'admin'
      };

      const endpoint = editId ? `/api/receipts/${editId}` : '/api/receipts';
      const method = editId ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error('Failed to save receipt');

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      triggerNotification(customStatus === 'draft' ? 'Draft saved to database!' : 'Receipt validated and saved!');
    } catch (e) {
      triggerNotification('Error connecting to database');
    } finally {
      setIsSaving(false);
    }
  };

  // Handle Print / PDF Download
  const handlePrint = () => {
    triggerNotification('Generating receipt layout for print...');
    setTimeout(() => {
      window.print();
    }, 500);
  };

  // Handle AI autofill scan simulation
  const handleAIAutofill = () => {
    confetti({
      particleCount: 50,
      colors: ['#c084fc', '#6366f1']
    });
    setAmount('750.00');
    setFromAccountName('Premium Savings');
    setFromAccountNumber('9876543');
    setFromAccountBalance('14250.00');
    setTo('John Doe');
    setEmail('johndoe@gmail.com');
    setTransferDate(new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));
    triggerNotification('AI OCR scan completed successfully!');
  };

  return (
    <div className="flex h-full flex-col bg-[#FAF7F2] text-[#1A1714] overflow-hidden print:bg-white print:text-black">
      
      {/* Dynamic Notification Toast Overlay */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#E8E0D6] bg-white/90 p-4 shadow-xl border-[#E8E0D6] animate-fade-in-up print:hidden">
          <div className="h-8 w-8 rounded-xl bg-[#C4973B]/10 border border-[#C4973B]/20 flex items-center justify-center text-[#C4973B]">
            <BellRing className="h-4.5 w-4.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#1A1714]">System Alert</h4>
            <p className="text-[10px] font-bold text-[#6B6560] mt-0.5">{notification}</p>
          </div>
        </div>
      )}

      {/* Editor top toolbar */}
      <div className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-[#E8E0D6] bg-white/80 px-6 backdrop-blur-xl print:hidden">
        <button 
          onClick={() => router.push('/dashboard/templates')}
          className="flex items-center gap-2 text-xs font-bold text-[#6B6560] hover:text-[#1A1714] transition cursor-pointer bg-transparent border-none"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Previews
        </button>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleAIAutofill}
            className="flex items-center gap-2 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 px-4 py-2 text-xs font-bold text-purple-400 border border-purple-500/25 transition cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" /> AI Scan
          </button>
          
          <button 
            onClick={() => handleSave('draft')}
            disabled={isSaving}
            className="flex items-center gap-2 rounded-xl bg-black/5 hover:bg-black/10 px-4 py-2 text-xs font-bold text-[#1A1714] border border-[#E8E0D6] transition cursor-pointer"
          >
            Save Draft
          </button>

          <button 
            onClick={() => handleSave('success')}
            disabled={isSaving}
            className="flex items-center gap-2 rounded-xl bg-[#C4973B] hover:bg-emerald-400 px-4.5 py-2 text-xs font-bold text-white transition cursor-pointer disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" /> {editId ? 'Update' : 'Save DB'}
          </button>

          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 rounded-xl bg-black/5 hover:bg-black/10 px-4 py-2 text-xs font-bold text-[#1A1714] border border-[#E8E0D6] transition cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> Download PDF / Print
          </button>
        </div>
      </div>

      {/* Workspace columns */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Form Controls Column */}
        <section className="flex-1 max-w-full lg:max-w-[45%] border-r border-[#E8E0D6] p-6 space-y-6 overflow-y-auto no-scrollbar print:hidden bg-white">
          
          {/* Theme Selector */}
          <div className="rounded-2xl border border-[#E8E0D6] bg-white p-5 space-y-4">
            <h4 className="text-xs font-bold text-[#C4973B] uppercase tracking-wider">Theme Controls</h4>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#6B6560] mr-2">Color Mode:</span>
              <button className="px-4 py-2 text-xs font-bold rounded-xl bg-[#C4973B] text-white">
                🌞 Light Mode (Active)
              </button>
              <button onClick={() => triggerNotification('Light mode is disabled for luxury dashboard')} className="px-4 py-2 text-xs font-bold rounded-xl bg-black/5 text-[#1A1714] hover:bg-black/10">
                🌙 Dark Mode
              </button>
            </div>
          </div>

          {/* Device Controls */}
          <div className="rounded-2xl border border-[#E8E0D6] bg-white p-5 space-y-4">
            <h4 className="text-xs font-bold text-[#C4973B] uppercase tracking-wider">Device Settings</h4>
            
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-[#6B6560]">Battery:</span>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={batteryPercent}
                  onChange={(e) => setBatteryPercent(e.target.value)}
                  className="h-1.5 w-24 rounded-lg bg-slate-800 accent-[#C4973B] outline-none"
                />
                <span className="text-xs font-bold text-[#1A1714]">{batteryPercent}%</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#6B6560]">Show Percent:</span>
                <button
                  onClick={() => setShowBattery(true)}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                    showBattery ? 'bg-[#C4973B] text-white' : 'bg-black/5 text-[#1A1714]'
                  }`}
                >
                  Yes
                </button>
                <button
                  onClick={() => setShowBattery(false)}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                    !showBattery ? 'bg-[#C4973B] text-white' : 'bg-black/5 text-[#1A1714]'
                  }`}
                >
                  No
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2 border-t border-[#E8E0D6]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#6B6560]">Network:</span>
                {[1, 2, 3, 4].map((bar) => (
                  <button
                    key={bar}
                    onClick={() => setNetworkBars(bar)}
                    className={`px-2.5 py-1 text-xs font-bold rounded-md transition ${
                      networkBars === bar ? 'bg-[#C4973B] text-white' : 'bg-black/5 text-[#1A1714]'
                    }`}
                  >
                    {bar}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#6B6560]">Type:</span>
                {['wifi', '5g', 'lte'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setConnectionType(type)}
                    className={`px-3 py-1 text-xs font-bold rounded-md uppercase transition ${
                      connectionType === type ? 'bg-[#C4973B] text-white' : 'bg-black/5 text-[#1A1714]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2 border-t border-[#E8E0D6]">
              <span className="text-xs font-semibold text-[#6B6560]">Clock Time:</span>
              <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="Enter time..."
                className="rounded-lg border border-[#E8E0D6] bg-[#FAF7F2] px-3 py-1.5 text-xs text-[#1A1714] outline-none focus:border-[#C4973B]/50"
              />
            </div>
          </div>

          {/* Receipt Info Controls */}
          <div className="rounded-2xl border border-[#E8E0D6] bg-white p-6 space-y-5">
            <h4 className="text-xs font-bold text-[#C4973B] uppercase tracking-wider">Receipt Editor</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-[#C4973B] uppercase tracking-wider">Bank Logo Brand</label>
                <select
                  value={bankBrand}
                  onChange={(e) => setBankBrand(e.target.value)}
                  className="rounded-xl border border-[#E8E0D6] bg-[#FAF7F2] px-4 py-3 text-xs text-[#1A1714] outline-none focus:border-[#C4973B]/50 cursor-pointer"
                >
                  <option value="meezan">Meezan Bank</option>
                  <option value="hbl">HBL Bank</option>
                  <option value="ubl">UBL Bank</option>
                  <option value="mcb">MCB Bank</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-[#C4973B] uppercase tracking-wider">Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="rounded-xl border border-[#E8E0D6] bg-[#FAF7F2] px-4 py-3 text-xs text-[#1A1714] outline-none focus:border-[#C4973B]/50 cursor-pointer"
                >
                  <option value="USD">USD ($)</option>
                  <option value="PKR">PKR (Rs)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="AED">AED (Dh)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#C4973B] uppercase tracking-wider">Reference No.</label>
              <input
                type="text"
                value={refNo}
                onChange={(e) => setRefNo(e.target.value)}
                className="rounded-xl border border-[#E8E0D6] bg-[#FAF7F2] px-4 py-3 text-sm text-[#1A1714] outline-none focus:border-[#C4973B]/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#C4973B] uppercase tracking-wider">Amount</label>
              <input
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="rounded-xl border border-[#E8E0D6] bg-[#FAF7F2] px-4 py-3 text-sm text-[#1A1714] outline-none focus:border-[#C4973B]/50"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-[#C4973B] uppercase tracking-wider">From Account Details</label>
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  value={fromAccountName}
                  onChange={(e) => setFromAccountName(e.target.value)}
                  placeholder="Account Name (e.g. Chequing)"
                  className="rounded-xl border border-[#E8E0D6] bg-[#FAF7F2] px-4 py-3 text-sm text-[#1A1714] outline-none focus:border-[#C4973B]/50"
                />
                <input
                  type="text"
                  value={fromAccountNumber}
                  onChange={(e) => setFromAccountNumber(e.target.value)}
                  placeholder="Account Number"
                  className="rounded-xl border border-[#E8E0D6] bg-[#FAF7F2] px-4 py-3 text-sm text-[#1A1714] outline-none focus:border-[#C4973B]/50"
                />
                <input
                  type="text"
                  value={fromAccountBalance}
                  onChange={(e) => setFromAccountBalance(e.target.value)}
                  placeholder="Account Balance"
                  className="rounded-xl border border-[#E8E0D6] bg-[#FAF7F2] px-4 py-3 text-sm text-[#1A1714] outline-none focus:border-[#C4973B]/50"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#C4973B] uppercase tracking-wider">To (Recipient)</label>
              <input
                type="text"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="rounded-xl border border-[#E8E0D6] bg-[#FAF7F2] px-4 py-3 text-sm text-[#1A1714] outline-none focus:border-[#C4973B]/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#C4973B] uppercase tracking-wider">Email</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl border border-[#E8E0D6] bg-[#FAF7F2] px-4 py-3 text-sm text-[#1A1714] outline-none focus:border-[#C4973B]/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#C4973B] uppercase tracking-wider">Transfer Date</label>
              <input
                type="text"
                value={transferDate}
                onChange={(e) => setTransferDate(e.target.value)}
                className="rounded-xl border border-[#E8E0D6] bg-[#FAF7F2] px-4 py-3 text-sm text-[#1A1714] outline-none focus:border-[#C4973B]/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#C4973B] uppercase tracking-wider">Expiry Date</label>
              <input
                type="text"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="rounded-xl border border-[#E8E0D6] bg-[#FAF7F2] px-4 py-3 text-sm text-[#1A1714] outline-none focus:border-[#C4973B]/50"
              />
            </div>
          </div>
        </section>

        {/* Right Phone Mockup column */}
        <section className="flex-1 flex items-center justify-center p-8 bg-[#FAF7F2] min-h-[700px] overflow-y-auto no-scrollbar print:bg-white print:p-0">
          <div id="receipt-print-area" className="relative flex w-full max-w-[340px] items-center justify-center overflow-hidden rounded-[36px] bg-white p-2 shadow-xl shadow-black/10 ring-[10px] ring-[#E8E0D6] print:ring-0 print:shadow-none print:max-w-full print:rounded-none">
            <ReceiptPhone 
              viewId={parseInt(templateId) || 1} 
              scale="lg" 
              data={{
                amount,
                fromAccountName,
                fromAccountNumber,
                fromAccountBalance,
                to,
                email,
                transferDate,
                expiryDate,
                currency,
                bankBrand,
                logoUrl,
                status,
                batteryPercent,
                showBattery,
                networkBars,
                connectionType,
                time,
                refNo
              }}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

export default function Builder() {
  return (
    <Suspense fallback={
      <div className="h-screen w-screen flex items-center justify-center bg-[#FAF7F2] text-[#1A1714]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#C4973B]/20 border-t-emerald-500"></div>
      </div>
    }>
      <BuilderContent />
    </Suspense>
  );
}
