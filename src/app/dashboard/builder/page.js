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
    <div className="flex h-full flex-col bg-slate-950 text-slate-50 overflow-hidden print:bg-white print:text-black">
      
      {/* Dynamic Notification Toast Overlay */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-white/5 bg-slate-900/90 p-4 shadow-2xl backdrop-blur-xl animate-fade-in-up print:hidden">
          <div className="h-8 w-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <BellRing className="h-4.5 w-4.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">System Alert</h4>
            <p className="text-[10px] font-bold text-slate-400 mt-0.5">{notification}</p>
          </div>
        </div>
      )}

      {/* Editor top toolbar */}
      <div className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-white/5 bg-slate-900/40 px-6 backdrop-blur-xl print:hidden">
        <button 
          onClick={() => router.push('/dashboard/templates')}
          className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition cursor-pointer bg-transparent border-none"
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
            className="flex items-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 px-4 py-2 text-xs font-bold text-slate-300 border border-white/10 transition cursor-pointer"
          >
            Save Draft
          </button>

          <button 
            onClick={() => handleSave('success')}
            disabled={isSaving}
            className="flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-4.5 py-2 text-xs font-bold text-slate-950 transition cursor-pointer disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" /> {editId ? 'Update' : 'Save DB'}
          </button>

          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 px-4 py-2 text-xs font-bold text-white border border-white/10 transition cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> Download PDF / Print
          </button>
        </div>
      </div>

      {/* Workspace columns */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Form Controls Column */}
        <section className="flex-1 max-w-full lg:max-w-[45%] border-r border-white/5 p-6 space-y-6 overflow-y-auto no-scrollbar print:hidden bg-slate-900/20">
          
          {/* Theme Selector */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-5 space-y-4">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Theme Controls</h4>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400 mr-2">Color Mode:</span>
              <button className="px-4 py-2 text-xs font-bold rounded-xl bg-emerald-500 text-slate-950">
                🌞 Dark Mode (Active)
              </button>
              <button onClick={() => triggerNotification('Light mode is disabled for luxury dashboard')} className="px-4 py-2 text-xs font-bold rounded-xl bg-white/5 text-slate-300 hover:bg-white/10">
                🌙 Light Mode
              </button>
            </div>
          </div>

          {/* Device Controls */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-5 space-y-4">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Device Settings</h4>
            
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-400">Battery:</span>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={batteryPercent}
                  onChange={(e) => setBatteryPercent(e.target.value)}
                  className="h-1.5 w-24 rounded-lg bg-slate-800 accent-emerald-500 outline-none"
                />
                <span className="text-xs font-bold text-slate-300">{batteryPercent}%</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-400">Show Percent:</span>
                <button
                  onClick={() => setShowBattery(true)}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                    showBattery ? 'bg-emerald-500 text-slate-950' : 'bg-white/5 text-slate-300'
                  }`}
                >
                  Yes
                </button>
                <button
                  onClick={() => setShowBattery(false)}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                    !showBattery ? 'bg-emerald-500 text-slate-950' : 'bg-white/5 text-slate-300'
                  }`}
                >
                  No
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2 border-t border-white/5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-400">Network:</span>
                {[1, 2, 3, 4].map((bar) => (
                  <button
                    key={bar}
                    onClick={() => setNetworkBars(bar)}
                    className={`px-2.5 py-1 text-xs font-bold rounded-md transition ${
                      networkBars === bar ? 'bg-emerald-500 text-slate-950' : 'bg-white/5 text-slate-300'
                    }`}
                  >
                    {bar}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-400">Type:</span>
                {['wifi', '5g', 'lte'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setConnectionType(type)}
                    className={`px-3 py-1 text-xs font-bold rounded-md uppercase transition ${
                      connectionType === type ? 'bg-emerald-500 text-slate-950' : 'bg-white/5 text-slate-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2 border-t border-white/5">
              <span className="text-xs font-semibold text-slate-400">Clock Time:</span>
              <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="Enter time..."
                className="rounded-lg border border-white/5 bg-white/[0.03] px-3 py-1.5 text-xs text-white outline-none focus:border-emerald-500/50"
              />
            </div>
          </div>

          {/* Receipt Info Controls */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6 space-y-5">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Receipt Editor</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Bank Logo Brand</label>
                <select
                  value={bankBrand}
                  onChange={(e) => setBankBrand(e.target.value)}
                  className="rounded-xl border border-white/5 bg-slate-900 px-4 py-3 text-xs text-white outline-none focus:border-emerald-500/50 cursor-pointer"
                >
                  <option value="meezan">Meezan Bank</option>
                  <option value="hbl">HBL Bank</option>
                  <option value="ubl">UBL Bank</option>
                  <option value="mcb">MCB Bank</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="rounded-xl border border-white/5 bg-slate-900 px-4 py-3 text-xs text-white outline-none focus:border-emerald-500/50 cursor-pointer"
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
              <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Reference No.</label>
              <input
                type="text"
                value={refNo}
                onChange={(e) => setRefNo(e.target.value)}
                className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Amount</label>
              <input
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">From Account Details</label>
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  value={fromAccountName}
                  onChange={(e) => setFromAccountName(e.target.value)}
                  placeholder="Account Name (e.g. Chequing)"
                  className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50"
                />
                <input
                  type="text"
                  value={fromAccountNumber}
                  onChange={(e) => setFromAccountNumber(e.target.value)}
                  placeholder="Account Number"
                  className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50"
                />
                <input
                  type="text"
                  value={fromAccountBalance}
                  onChange={(e) => setFromAccountBalance(e.target.value)}
                  placeholder="Account Balance"
                  className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">To (Recipient)</label>
              <input
                type="text"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Email</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Transfer Date</label>
              <input
                type="text"
                value={transferDate}
                onChange={(e) => setTransferDate(e.target.value)}
                className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Expiry Date</label>
              <input
                type="text"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50"
              />
            </div>
          </div>
        </section>

        {/* Right Phone Mockup column */}
        <section className="flex-1 flex items-center justify-center p-8 bg-[#090d16] min-h-[700px] overflow-y-auto no-scrollbar print:bg-white print:p-0">
          <div id="receipt-print-area" className="relative flex aspect-[1868/3960] w-full max-w-[340px] items-center justify-center overflow-hidden rounded-[36px] bg-white p-2 shadow-2xl shadow-black/80 ring-[10px] ring-slate-800 print:ring-0 print:shadow-none print:max-w-full print:rounded-none">
            <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
              <div className="absolute flex h-[3960px] w-[1868px] items-center justify-center origin-center scale-[0.165] print:scale-100 print:relative">
                {/* SVG Code with React Hooks bound */}
                <div className="artboard" style={{transform: 'scale(0.5)'}}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 1868 3960"
              >
                <defs>
                  <filter
                    id="Rectangle_153"
                    width="1868"
                    height="109"
                    x="0"
                    y="3529.5"
                    filterUnits="userSpaceOnUse"
                  >
                    <feOffset dy="-2"></feOffset>
                    <feGaussianBlur
                      result="blur"
                      stdDeviation="11.5"
                    ></feGaussianBlur>
                    <feFlood floodOpacity="0.169"></feFlood>
                    <feComposite in2="blur" operator="in"></feComposite>
                    <feComposite in="SourceGraphic"></feComposite>
                  </filter>
                </defs>
                <g data-name="Group 369" transform="translate(-5071.5 -50)">
                  <path
                    fill="#fff"
                    d="M0 0H1825V3960H0z"
                    data-name="Rectangle 448"
                    transform="translate(5093 50)"
                  ></path>
                  <path
                    fill="#b13a49"
                    d="M0 0H1825V414H0z"
                    data-name="Rectangle 449"
                    transform="translate(5093 50)"
                  ></path>
                  <path
                    fill="#fff"
                    d="M0 69.5A5.494 5.494 0 015.5 64h66a5.5 5.5 0 010 11h-66A5.494 5.494 0 010 69.5zM0 97a5.494 5.494 0 015.5-5.5h66a5.5 5.5 0 010 11h-66A5.494 5.494 0 010 97zm77 27.5a5.494 5.494 0 01-5.5 5.5h-66a5.5 5.5 0 110-11h66a5.494 5.494 0 015.5 5.5z"
                    transform="translate(5191.457 272)"
                  ></path>
                  <text
                    fill="#eee"
                    data-name="Send Money"
                    fontFamily="Inter18pt-Regular, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="69"
                    transform="translate(5800 401)"
                  >
                    <tspan x="0" y="0">Send Money</tspan>
                  </text>
                  <g
                    fill="none"
                    stroke="#fff"
                    strokeWidth="4"
                    data-name="Ellipse 22"
                    transform="translate(6754.934 343.783)"
                  >
                    <circle cx="27.5" cy="27.5" r="27.5" stroke="none"></circle>
                    <circle cx="27.5" cy="27.5" r="25.5"></circle>
                  </g>
                  <path
                    fill="none"
                    stroke="#fff"
                    strokeWidth="4"
                    d="M6757.934 378.283l-4.25 22.75 15.5-8.25"
                    data-name="Path 44"
                  ></path>
                  <g
                    fill="#b53242"
                    stroke="#b53242"
                    strokeWidth="1"
                    data-name="Rectangle 155"
                    transform="rotate(10 1239.821 38823.732)"
                  >
                    <path stroke="none" d="M0 0H6V17H0z"></path>
                    <path fill="none" d="M0.5 0.5H5.5V16.5H0.5z"></path>
                  </g>
                  <g
                    fill="#b53242"
                    stroke="#b53242"
                    strokeWidth="1"
                    data-name="Rectangle 156"
                    transform="rotate(62.03 3064.333 5820.63)"
                  >
                    <path stroke="none" d="M0 0H6V8.312H0z"></path>
                    <path fill="none" d="M0.5 0.5H5.5V7.812H0.5z"></path>
                  </g>
                  <g
                    fill="#b13a49"
                    stroke="#b13a49"
                    strokeWidth="1"
                    data-name="Rectangle 157"
                    transform="rotate(22 2377.834 17716.283)"
                  >
                    <path stroke="none" d="M0 0H9V5H0z"></path>
                    <path fill="none" d="M0.5 0.5H8.5V4.5H0.5z"></path>
                  </g>
                  <g
                    fill="#b13a49"
                    stroke="#b13a49"
                    strokeWidth="1"
                    data-name="Rectangle 158"
                    transform="rotate(-14.98 4879.902 -25649.075)"
                  >
                    <path stroke="none" d="M0 0H7.236V13.624H0z"></path>
                    <path fill="none" d="M0.5 0.5H6.736V13.124H0.5z"></path>
                  </g>
                  <g
                    fill="#b53242"
                    stroke="#fff"
                    strokeWidth="4"
                    data-name="Ellipse 22"
                    transform="translate(6768.266 361.783)"
                  >
                    <ellipse
                      cx="24.561"
                      cy="24.561"
                      stroke="none"
                      rx="24.561"
                      ry="24.561"
                    ></ellipse>
                    <ellipse
                      cx="24.561"
                      cy="24.561"
                      fill="none"
                      rx="22.561"
                      ry="22.561"
                    ></ellipse>
                  </g>
                  <path
                    fill="#b53242"
                    stroke="#fff"
                    strokeWidth="4"
                    d="M6814.708 392.596l3.795 20.32-13.842-7.369"
                    data-name="Path 44"
                  ></path>
                  <g
                    fill="#b53242"
                    stroke="#b53242"
                    strokeWidth="1"
                    data-name="Rectangle 155"
                    transform="scale(-1) rotate(-10.02 -5711.91 38666.309)"
                  >
                    <path stroke="none" d="M0 0H5.359V15.183H0z"></path>
                    <path fill="none" d="M0.5 0.5H4.859V14.683H0.5z"></path>
                  </g>
                  <g
                    fill="#b53242"
                    stroke="#b53242"
                    strokeWidth="1"
                    data-name="Rectangle 156"
                    transform="rotate(117.97 3286.245 2249.005)"
                  >
                    <path stroke="none" d="M0 0H5.359V7.424H0z"></path>
                    <path fill="none" d="M0.5 0.5H4.859V6.924H0.5z"></path>
                  </g>
                  <path
                    fill="#fafafa"
                    d="M0 0H1825V682H0z"
                    data-name="Rectangle 450"
                    transform="translate(5093 464)"
                  ></path>
                  <text
                    fill="#515151"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="88"
                    fontWeight="500"
                    transform="translate(5740 634)"
                  >
                    <tspan x="0" y="0">Confirmation</tspan>
                  </text>
                  <text
                    fill="#6a6969"
                    data-name="Your transfer has been sent!"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="63"
                    fontWeight="500"
                    transform="translate(5610 778)"
                  >
                    <tspan x="0" y="0">Your transfer has been sent!</tspan>
                  </text>
                  <text
                    fill="#6b6868"
                    data-name="{refNo}"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="55"
                    fontWeight="500"
                    transform="translate(6000 931)"
                  >
                    <tspan x="0" y="0" textAnchor="middle">
                      {refNo}
                    </tspan>
                  </text>
                  <ellipse
                    cx="120.5"
                    cy="119.5"
                    fill="#619c70"
                    data-name="Ellipse 2"
                    rx="120.5"
                    ry="119.5"
                    transform="translate(5885 1032)"
                  ></ellipse>
                  <path
                    fill="#fff"
                    d="M5839.667 1369.333l13.7-13.7 30 30 79.3-93.633 14.333 14.667L5883.372 1414z"
                    data-name="Path 1"
                    transform="translate(97.166 -201.5)"
                  ></path>
                  <text
                    fill="#585858"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="55"
                    fontWeight="500"
                    transform="translate(5209 1407)"
                  >
                    <tspan x="0" y="0">Amount</tspan>
                  </text>
                  <text
                    fill="#585858"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="55"
                    fontWeight="500"
                    transform="translate(5206 2239)"
                  >
                    <tspan x="0" y="0">To</tspan>
                  </text>
                  <text
                    fill="#656565"
                    data-name="Transfer date"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="55"
                    fontWeight="500"
                    transform="translate(5207 2886)"
                  >
                    <tspan x="0" y="0">Transfer date</tspan>
                  </text>
                  <text
                    fill="#707070"
                    data-name="Expiry date"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="55"
                    fontWeight="500"
                    transform="translate(5208 3188)"
                  >
                    <tspan x="0" y="0">Expiry date</tspan>
                  </text>
                  <text
                    fill="#585858"
                    data-name="From account"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="55"
                    fontWeight="500"
                    transform="translate(5206 1811)"
                  >
                    <tspan x="0" y="0">From account</tspan>
                  </text>
                  <text
                    fill="#3d3d3d"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="72"
                    fontWeight="500"
                    transform="translate(5204 1928)"
                  >
                    <tspan x="0" y="0">{fromAccountName}</tspan>
                  </text>
                  <text
                    fill="#3d3d3d"
                    data-name="One-time contact"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="72"
                    fontWeight="500"
                    transform="translate(5205 2358)"
                  >
                    <tspan x="0" y="0">{to}</tspan>
                  </text>
                  <text
                    fill="#3d3d3d"
                    data-name="{transferDate}"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="72"
                    fontWeight="500"
                    transform="translate(5208 3016)"
                  >
                    <tspan x="0" y="0">{transferDate}</tspan>
                  </text>
                  <text
                    fill="#3d3d3d"
                    data-name="{expiryDate}"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="72"
                    fontWeight="500"
                    transform="translate(5208 3314)"
                  >
                    <tspan x="0" y="0">{expiryDate}</tspan>
                  </text>
                  <text
                    fill="#727272"
                    data-name="{fromAccountNumber}"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="59"
                    fontWeight="500"
                    transform="translate(5204 2038)"
                  >
                    <tspan x="0" y="0">{fromAccountNumber}</tspan>
                  </text>
                  <text
                    fill="#8f8f8f"
                    data-name="{email}"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="56"
                    fontWeight="500"
                    transform="translate(5206 2464)"
                  >
                    <tspan x="0" y="0">{email}</tspan>
                  </text>
                  <text
                    fill="#5e5c5c"
                    data-name="{currencySymbol}{fromAccountBalance}"
                    fontFamily="Inter18pt-Regular, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="71"
                    transform="translate(6750 1927)"
                  >
                    <tspan x="0" y="0" textAnchor="end">{currencySymbol}{fromAccountBalance}</tspan>
                  </text>
                  <text
                    fill="#585858"
                    data-name="$16.36"
                    fontFamily="Inter18pt-Regular, &#x27;sans-serif &#x27;"
                    fontSize="151"
                    transform="translate(5202 1608)"
                  >
                    <tspan x="0" y="0">{currencySymbol} {amount}</tspan>
                  </text>
                  <text
                    fill="#b53242"
                    data-name="Save to My contacts"
                    fontFamily="Inter18pt-Medium, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="65"
                    fontWeight="500"
                    textDecoration="underline"
                    transform="translate(5341 2726)"
                  >
                    <tspan x="0" y="0">Save to My contacts</tspan>
                  </text>
                  <image
                    width="113"
                    height="113"
                    data-name="Image 4"
                    transform="translate(5205 2650)"
                    xlinkHref={logoUrl}
                  ></image>
                  <path
                    fill="#fff"
                    d="M0 0H143V116H0z"
                    data-name="Rectangle 154"
                    transform="translate(5187 2654)"
                  ></path>
                  <g
                    fill="#fff"
                    stroke="#b53242"
                    strokeWidth="4"
                    data-name="Ellipse 20"
                    transform="translate(5245 2669)"
                  >
                    <circle cx="17.5" cy="17.5" r="17.5" stroke="none"></circle>
                    <circle cx="17.5" cy="17.5" r="15.5" fill="none"></circle>
                  </g>
                  <g
                    fill="#fff"
                    stroke="#b53242"
                    strokeWidth="4"
                    data-name="Ellipse 21"
                    transform="translate(5271 2712)"
                  >
                    <circle cx="15.5" cy="15.5" r="15.5" stroke="none"></circle>
                    <circle cx="15.5" cy="15.5" r="13.5" fill="none"></circle>
                  </g>
                  <path
                    fill="none"
                    stroke="#b53242"
                    strokeWidth="4"
                    d="M5273.2 2710.8h-27.4s-17 4.2-16.8 14 0 12.8 0 12.8h36.6"
                    data-name="Path 42"
                  ></path>
                  <text
                    fill="#b53242"
                    data-name="+"
                    fontFamily="SegoeUI, Segoe UI"
                    fontSize="29"
                    transform="translate(5278 2735)"
                  >
                    <tspan x="0" y="0">+</tspan>
                  </text>
                  <text
                    fill="#3d3d3d"
                    data-name="Track this transfer"
                    fontFamily="Inter18pt-Bold, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="71"
                    fontWeight="700"
                    transform="translate(5197 3539)"
                  >
                    <tspan x="0" y="0">Track this transfer</tspan>
                  </text>
                  <path
                    fill="#efeeee"
                    d="M0 0H1693V6H0z"
                    data-name="Rectangle 4"
                    transform="translate(5159 3419)"
                  ></path>
                  <g
                    filter="url(#Rectangle_153)"
                    transform="translate(5071.5 50)"
                  >
                    <path
                      fill="#fff"
                      d="M0 0H1799V40H0z"
                      data-name="Rectangle 153"
                      transform="translate(34.5 3566)"
                    ></path>
                  </g>
                  <path
                    fill="#fff"
                    d="M0 0H1825V270H0z"
                    data-name="Rectangle 152"
                    transform="translate(5093 3616)"
                  ></path>
                  <g
                    fill="#b53242"
                    stroke="#b53242"
                    strokeWidth="5"
                    data-name="Rectangle 6"
                    transform="translate(6024 3643)"
                  >
                    <rect width="860" height="185" stroke="none" rx="12"></rect>
                    <rect
                      width="855"
                      height="180"
                      x="2.5"
                      y="2.5"
                      fill="none"
                      rx="9.5"
                    ></rect>
                  </g>
                  <text
                    fill="#fff"
                    data-name="New transfer"
                    fontFamily="Inter18pt-Regular, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="65"
                    transform="translate(6263 3765)"
                  >
                    <tspan x="0" y="0">New transfer</tspan>
                  </text>
                  <g
                    fill="none"
                    stroke="#b53242"
                    strokeWidth="5"
                    data-name="Rectangle 5"
                    transform="translate(5128 3643)"
                  >
                    <rect width="860" height="185" stroke="none" rx="12"></rect>
                    <rect
                      width="855"
                      height="180"
                      x="2.5"
                      y="2.5"
                      rx="9.5"
                    ></rect>
                  </g>
                  <text
                    fill="#b53242"
                    data-name="My Accounts"
                    fontFamily="Inter18pt-Regular, &#x27;Inter \\31 8pt \\31 8pt&#x27;"
                    fontSize="65"
                    transform="translate(5358 3765)"
                  >
                    <tspan x="0" y="0">My Accounts</tspan>
                  </text>
                  <rect
                    width="662"
                    height="21"
                    fill="#383838"
                    data-name="Rectangle 11"
                    rx="10.5"
                    transform="translate(5680 3954)"
                  ></rect>
                </g>
              
  {qrCodeUrl && (
    <image href={qrCodeUrl} x="1200" y="2800" width="220" height="220" />
  )}

</svg>
</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function Builder() {
  return (
    <Suspense fallback={
      <div className="h-screen w-screen flex items-center justify-center bg-slate-950 text-white">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-500/20 border-t-emerald-500"></div>
      </div>
    }>
      <BuilderContent />
    </Suspense>
  );
}
