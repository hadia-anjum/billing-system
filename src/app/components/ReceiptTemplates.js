'use client';

import React from 'react';

/* ================================================================== */
/*  Template metadata — 117 unique entries                             */
/* ================================================================== */
const BASE_META = [
  { id: 1,  name: 'Bank Send Money',              category: 'Bank',     description: 'Bank send-money confirmation with green checkmark' },
  { id: 2,  name: 'Crypto Withdrawal',            category: 'Crypto',   description: 'USDC ERC-20 withdrawal pending status' },
  { id: 3,  name: 'Interac e-Transfer',           category: 'Transfer', description: 'Interac e-Transfer received confirmation' },
  { id: 4,  name: 'Revolut Payment',              category: 'Payment',  description: 'Revolut-style payment with avatar' },
  { id: 5,  name: 'PayPal Receipt',               category: 'Payment',  description: 'PayPal payment receipt with blue header' },
  { id: 6,  name: 'Wise Transfer',                category: 'Transfer', description: 'Wise multi-currency transfer with rate' },
  { id: 7,  name: 'ATM Withdrawal',               category: 'ATM',      description: 'Classic ATM withdrawal slip' },
  { id: 8,  name: 'Zelle Payment',                category: 'Payment',  description: 'Zelle sent payment confirmation' },
  { id: 9,  name: 'Apple Pay Receipt',            category: 'Payment',  description: 'Apple Pay minimal receipt' },
  { id: 10, name: 'Cash App Receipt',             category: 'Payment',  description: 'Cash App payment with cashtag' },
  { id: 11, name: 'Bank Statement',               category: 'Bank',     description: 'Monthly bank statement summary' },
  { id: 12, name: 'Wire Transfer',                category: 'Transfer', description: 'SWIFT wire transfer confirmation' },
  { id: 13, name: 'Venmo Payment',                category: 'Payment',  description: 'Venmo social-style payment' },
  { id: 14, name: 'Google Pay Receipt',           category: 'Payment',  description: 'Google Pay UPI transaction' },
  { id: 15, name: 'Stripe Invoice',               category: 'Business', description: 'Stripe professional invoice' },
  { id: 16, name: 'Western Union',                category: 'Transfer', description: 'Western Union MTCN receipt' },
  { id: 17, name: 'Bitcoin Transaction',          category: 'Crypto',   description: 'Bitcoin on-chain transaction' },
  { id: 18, name: 'Loan Payment',                 category: 'Bank',     description: 'Bank loan EMI payment receipt' },
  { id: 19, name: 'Credit Card Statement',        category: 'Bank',     description: 'Credit card statement with transactions' },
  { id: 20, name: 'Ethereum Transaction',         category: 'Crypto',   description: 'Ethereum token transfer receipt' },
  { id: 21, name: 'MoneyGram Receipt',            category: 'Transfer', description: 'MoneyGram international transfer' },
  { id: 22, name: 'Check Deposit',                category: 'Bank',     description: 'Mobile check deposit confirmation' },
  { id: 23, name: 'Stock Trade',                  category: 'Business', description: 'Stock buy/sell trade confirmation' },
  { id: 24, name: 'Insurance Premium',            category: 'Business', description: 'Insurance premium payment receipt' },
  { id: 25, name: 'Utility Bill',                 category: 'Payment',  description: 'Utility bill payment confirmation' },
  { id: 26, name: 'Rent Payment',                 category: 'Payment',  description: 'Rent payment receipt with property info' },
  { id: 27, name: 'HK FPS Transfer',              category: 'Transfer', description: 'Hong Kong Faster Payment System transfer' },
  { id: 28, name: 'China UnionPay',               category: 'Payment',  description: 'Chinese UnionPay bank transfer with Chinese characters' },
  { id: 29, name: 'Subscription Invoice',         category: 'Business', description: 'SaaS subscription billing invoice' },
  { id: 30, name: 'Currency Exchange',            category: 'Transfer', description: 'Foreign currency exchange receipt' },
];

/* Build 117 entries by cycling through base 30 with variation labels */
const VARIATION_LABELS = ['', ' - Alt', ' - Variant B', ' - Variant C'];

function buildFullMeta() {
  const out = [];
  for (let id = 1; id <= 117; id++) {
    const baseIdx = ((id - 1) % 30);
    const variation = Math.floor((id - 1) / 30);
    const base = BASE_META[baseIdx];
    const suffix = variation === 0 ? '' : VARIATION_LABELS[variation] || ` #${variation + 1}`;
    out.push({
      id,
      name: base.name + suffix,
      category: base.category,
      description: base.description + (variation > 0 ? ` (variation ${variation + 1})` : ''),
    });
  }
  return out;
}

const ALL_META = buildFullMeta();

export function getTemplateInfo(viewId) {
  const clamped = Math.max(1, Math.min(viewId, 117));
  return ALL_META[clamped - 1] || ALL_META[0];
}

/* ================================================================== */
/*  Shared tiny SVG icons (no external deps)                           */
/* ================================================================== */
const SignalIcon = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
    <rect x="1" y="11" width="2.5" height="5" rx="0.5" />
    <rect x="5" y="8" width="2.5" height="8" rx="0.5" />
    <rect x="9" y="5" width="2.5" height="11" rx="0.5" />
    <rect x="13" y="1" width="2.5" height="15" rx="0.5" />
  </svg>
);

const WifiIcon = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <circle cx="12" cy="20" r="1" fill="currentColor" />
  </svg>
);

const BatteryIcon = ({ size = 12 }) => (
  <svg width={size * 1.6} height={size} viewBox="0 0 28 16" fill="currentColor">
    <rect x="0.5" y="0.5" width="23" height="15" rx="2.5" stroke="currentColor" fill="none" strokeWidth="1" />
    <rect x="2.5" y="2.5" width="17" height="11" rx="1" />
    <rect x="24.5" y="5" width="2.5" height="6" rx="1" />
  </svg>
);

const CheckCircle = ({ size = 48, color = '#22c55e' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="24" fill={color} />
    <path d="M14 24l7 7 13-13" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BackArrow = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

const XIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const EnvelopeIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M22 4L12 13 2 4" />
  </svg>
);

const ShareIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

const DownloadIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

/* ================================================================== */
/*  Status bar                                                         */
/* ================================================================== */
const StatusBar = ({ dark = false, sm = false, data = {} }) => {
  const c = dark ? 'text-white' : 'text-black';
  const time = data.time || '9:34';
  
  if (sm) {
    return (
      <div className={`flex items-center justify-between px-1 ${c}`} style={{ height: 8, fontSize: 4 }}>
        <span className="font-semibold">{time}</span>
        <div className="flex items-center gap-[2px]">
          <SignalIcon size={4} /><WifiIcon size={4} /><BatteryIcon size={4} />
        </div>
      </div>
    );
  }
  return (
    <div className={`flex items-center justify-between px-3 pt-1 ${c}`} style={{ height: 22, fontSize: 11 }}>
      <span className="font-semibold">{time}</span>
      <div className="flex items-center gap-1">
        <SignalIcon size={12} /><WifiIcon size={12} /><BatteryIcon size={10} />
      </div>
    </div>
  );
};

/* ================================================================== */
/*  Divider helpers                                                    */
/* ================================================================== */
const Divider = () => <div className="border-t border-gray-200 my-1" />;
const DividerDark = () => <div className="border-t border-gray-700 my-1" />;

/* ================================================================== */
/*  Row helper                                                         */
/* ================================================================== */
const Row = ({ label, value, bold = false, sm = false }) => (
  <div className={`flex justify-between ${sm ? 'py-[1px]' : 'py-[2px]'}`} style={{ fontSize: sm ? 5 : 9 }}>
    <span className="text-gray-500">{label}</span>
    <span className={bold ? 'font-semibold text-gray-900' : 'text-gray-700'}>{value}</span>
  </div>
);

/* ================================================================== */
/*  VIEW 1  –  Bank "Send Money"                                       */
/* ================================================================== */
const View1 = ({ sm, variation = 0, data = {} }) => {
  const amounts = ['$16.36', '$25.00', '$42.50', '$100.00', '$8.99', '$55.00', '$77.25'];
  const refs = ['104600564168', '104600789234', '104600912456', '104601034567', '104601156789', '104601267890', '104601378901'];
  const balances = ['$621.76', '$1,204.50', '$340.00', '$2,885.10', '$512.33', '$945.60', '$3,100.00'];
  const dates = ['Aug 01, 2023', 'Sep 15, 2023', 'Oct 03, 2023', 'Nov 20, 2023'];
  const v = variation % amounts.length;
  const amt = amounts[v];
  const ref = refs[v];
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div className="w-3 h-3 rounded-full bg-green-500 mb-[2px]" />
        <div style={{ fontSize: 5 }} className="font-bold">{data.amount ? (data.currency || "") + data.amount : amt}</div>
        <div style={{ fontSize: 3 }} className="text-gray-400">Sent</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="flex items-center px-3 py-1 border-b border-gray-100">
        <BackArrow size={12} />
        <span className="ml-2 font-semibold" style={{ fontSize: 11 }}>Send Money</span>
      </div>
      <div className="flex-1 flex flex-col items-center justify-start pt-4 px-3">
        <CheckCircle size={36} />
        <p className="font-bold mt-2" style={{ fontSize: 14 }}>{data.amount ? (data.currency || "") + data.amount : amt}</p>
        <p className="text-gray-400 mt-[2px]" style={{ fontSize: 8 }}>Transfer Successful</p>
        <div className="w-full mt-3 bg-gray-50 rounded-lg p-2">
          <Row label="From" value={`Chequing ${data.fromAccountBalance ? (data.currency || "") + data.fromAccountBalance : balances[v]}`} />
          <Divider />
          <Row label="To" value="One-time contacts" />
          <Divider />
          <Row label="Reference #" value={data.refNo || ref} />
          <Divider />
          <Row label="Transfer Date" value={dates[variation % dates.length]} />
        </div>
        <button className="mt-3 w-full bg-green-600 text-white rounded-lg py-1" style={{ fontSize: 9 }}>Done</button>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 2  –  Crypto Withdrawal                                       */
/* ================================================================== */
const View2 = ({ sm, variation = 0, data = {} }) => {
  const coins = ['USDC', 'USDT', 'DAI', 'BUSD', 'TUSD', 'USDC', 'DAI'];
  const amts = ['1,651.5', '2,300.0', '985.25', '5,000.0', '750.0', '3,420.0', '1,100.5'];
  const cads = ['$2,150.81', '$2,990.00', '$1,280.83', '$6,500.00', '$975.00', '$4,446.00', '$1,430.65'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div className="w-3 h-3 rounded-full bg-yellow-400 mb-[2px]" />
        <div style={{ fontSize: 4 }} className="font-bold">{data.amount ? (data.currency || "") + data.amount : amts[v]} {coins[v]}</div>
        <div style={{ fontSize: 3 }} className="text-yellow-500">Pending</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="flex items-center px-3 py-1 border-b border-gray-100">
        <BackArrow size={12} />
        <span className="ml-2 font-semibold" style={{ fontSize: 11 }}>Withdraw {coins[v]} (ERC20)</span>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="flex items-center gap-1 mb-2">
          <span className="px-2 py-[2px] bg-yellow-100 text-yellow-700 rounded-full font-medium" style={{ fontSize: 8 }}>⏳ Pending</span>
          <span className="text-gray-400" style={{ fontSize: 8 }}>Aug 1, 2023</span>
        </div>
        <p className="font-bold" style={{ fontSize: 16 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]} {coins[v]}</p>
        <div className="bg-blue-50 rounded-lg p-2 mt-2 text-center">
          <p style={{ fontSize: 8 }} className="text-gray-500">Estimated Value</p>
          <p className="font-bold text-blue-700" style={{ fontSize: 13 }}>{cads[v]} CAD</p>
        </div>
        <div className="mt-2">
          <p className="font-semibold mb-1" style={{ fontSize: 9 }}>Withdrawal Details</p>
          <Row label="Sending" value={`${(parseFloat(amts[v].replace(',', '')) - 15).toLocaleString()} ${coins[v]}`} />
          <Divider />
          <Row label="Withdraw to" value="0xEcE288e..." />
          <Divider />
          <Row label="Network Type" value="ERC20" />
          <Divider />
          <Row label="Fee" value="15 USDT" />
          <Divider />
          <Row label="Total" value={`${data.amount ? (data.currency || "") + data.amount : amts[v]} ${coins[v]}`} bold />
        </div>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 3  –  Interac e-Transfer                                      */
/* ================================================================== */
const View3 = ({ sm, variation = 0, data = {} }) => {
  const names = ['Imara Ismath', 'Alex Chen', 'Sara Miller', 'Jordan Lee', 'Priya Patel', 'Kevin Wu', 'Natasha Roy'];
  const amts = ['$16.36', '$50.00', '$125.00', '$33.75', '$200.00', '$88.00', '$14.50'];
  const accs = ['7988', '4521', '3347', '8812', '6633', '2290', '5511'];
  const refs = ['C1AWeGWtzzz', 'D2BXfHXuaaa', 'E3CYgIYvbbb', 'F4DZhJZwccc', 'G5EAiKAxddd', 'H6FBjLByeee', 'I7GCkMCzfff'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="flex-1 flex flex-col">
        <div className="bg-gradient-to-b from-orange-500 to-yellow-500 flex-1 flex flex-col items-center justify-center">
          <div style={{ fontSize: 5 }} className="text-white font-bold">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
          <div style={{ fontSize: 3 }} className="text-white/70">e-Transfer</div>
        </div>
        <div className="bg-white h-2" />
      </div>
    );
  }
  return (
    <div className="flex-1 flex flex-col">
      <div className="bg-gradient-to-b from-orange-500 to-yellow-500 pt-3 pb-4 flex flex-col items-center text-white">
        <EnvelopeIcon size={22} />
        <p className="font-bold mt-1" style={{ fontSize: 18 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
        <p className="font-medium" style={{ fontSize: 9 }}>{data.to || names[v]}</p>
        <p className="opacity-70" style={{ fontSize: 7 }}>Interac e-Transfer®</p>
      </div>
      <div className="bg-white flex-1 px-3 pt-2 -mt-2 rounded-t-xl overflow-hidden">
        <p className="font-semibold mb-1" style={{ fontSize: 9 }}>Details</p>
        <Row label="Date received" value="Aug 02, 2023" />
        <Divider />
        <Row label="Deposited to" value={`Chequing (${accs[v]})`} />
        <Divider />
        <Row label="Reference" value={data.refNo || refs[v]} />
        <Divider />
        <div className="mt-2 bg-gray-50 rounded-lg p-2">
          <p className="text-gray-400" style={{ fontSize: 7 }}>Message</p>
          <p className="text-gray-700" style={{ fontSize: 8 }}>Thanks for dinner! 🍕</p>
        </div>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 4  –  Revolut style                                           */
/* ================================================================== */
const View4 = ({ sm, variation = 0, data = {} }) => {
  const names = ['Aashir Ashfaq', 'Maria López', 'Tom Wright', 'Lina Sato', 'Omar Farouk', 'Julie Tremblay', 'Ravi Kumar'];
  const amts = ['-27€', '-45€', '-12€', '-130€', '-8€', '-92€', '-210€'];
  const initials = ['AA', 'ML', 'TW', 'LS', 'OF', 'JT', 'RK'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div className="w-3 h-3 rounded-full bg-purple-500 mb-[2px] flex items-center justify-center" style={{ fontSize: 2 }}>
          <span className="text-white font-bold">{initials[v]}</span>
        </div>
        <div style={{ fontSize: 5 }} className="font-bold">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="flex justify-between items-center px-3 py-1">
        <XIcon size={14} />
        <span style={{ fontSize: 9 }} className="text-gray-400">•••</span>
      </div>
      <div className="flex-1 flex flex-col items-center pt-3 px-3">
        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mb-2">
          <span className="text-purple-600 font-bold" style={{ fontSize: 12 }}>{initials[v]}</span>
        </div>
        <p className="font-bold" style={{ fontSize: 20 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
        <p className="text-purple-600 font-medium" style={{ fontSize: 10 }}>{data.to || names[v]}</p>
        <p className="text-gray-400" style={{ fontSize: 8 }}>Moment Ago</p>
        <div className="flex gap-2 mt-3 w-full">
          {['Send again', 'Split bill', 'Schedule'].map((t) => (
            <button key={t} className="flex-1 bg-gray-100 rounded-lg py-1 text-gray-700 font-medium" style={{ fontSize: 7 }}>{t}</button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 5  –  PayPal Receipt                                          */
/* ================================================================== */
const View5 = ({ sm, variation = 0, data = {} }) => {
  const amount = data.amount || '100';
  const to = data.to || 'CESAR VERDECIA SUAREZ LLC';
  const currency = data.currency || 'CAD';

  if (sm) {
    return (
      <div className="bg-[#1b3314] flex-1 flex flex-col items-center justify-center p-1 relative overflow-hidden">
        <div className="text-[10px]">🎉</div>
        <div style={{ fontSize: 4 }} className="font-bold text-[#bafc3d] mt-1">ALL DONE</div>
      </div>
    );
  }

  return (
    <div className="bg-[#1b3314] flex-1 flex flex-col text-white relative">
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        {/* Confetti / Ribbon placeholder */}
        <div className="relative w-32 h-32 mb-6 flex items-center justify-center">
          <div className="absolute w-full h-full text-7xl animate-bounce" style={{ filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.5))' }}>🎉</div>
          {/* Decorative confetti bits */}
          <div className="absolute top-0 left-0 w-2 h-6 bg-pink-500 rounded-sm transform rotate-45"></div>
          <div className="absolute bottom-4 right-2 w-3 h-3 bg-blue-500 rounded-sm transform rotate-12"></div>
          <div className="absolute top-10 right-0 w-2 h-8 bg-green-400 rounded-sm transform -rotate-12"></div>
        </div>
        
        <h2 className="text-[#bafc3d] text-2xl font-black tracking-wide mb-3">ALL DONE</h2>
        
        <p className="text-[11px] text-white/90 leading-relaxed max-w-[200px]">
          You paid {amount} {currency} to {to.toUpperCase()}
        </p>
      </div>
      
      <div className="px-6 pb-8 pt-4">
        <button className="w-full bg-[#bafc3d] text-[#1b3314] font-bold py-3.5 rounded-full text-sm">
          Done
        </button>
      </div>
    </div>
  );
};
/*  VIEW 6  –  Wise Transfer                                           */
/* ================================================================== */
const View6 = ({ sm, variation = 0, data = {} }) => {
  const amount = data.amount || '1779';
  const to = data.to || 'TJhbJW6WhcAwfJnmQHVg2XVF7kNAKTEQS';
  const date = data.transferDate || '2023-08-02';
  const time = data.time || '15:17:44';
  const dateTime = `${data.transferDate || date} ${time}`;

  if (sm) {
    return (
      <div className="bg-[#0f0f0f] flex-1 flex flex-col items-center justify-center p-1 text-white">
        <div style={{ fontSize: 3 }} className="text-gray-400 mb-[1px]">Amount</div>
        <div style={{ fontSize: 5 }} className="font-bold">{amount} USDT</div>
      </div>
    );
  }

  return (
    <div className="bg-[#0f0f0f] flex-1 flex flex-col text-white">
      <div className="px-4 py-3 border-b border-white/5 flex items-center">
        <BackArrow size={16} />
      </div>
      
      <div className="flex-1 overflow-y-auto px-4 py-6 no-scrollbar">
        <div className="text-center mb-8">
          <p className="text-xs text-gray-400 mb-1">Amount</p>
          <h1 className="text-2xl font-bold">{amount} USDT</h1>
        </div>

        {/* Timeline */}
        <div className="mb-8 px-2">
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-4 h-4 rounded-full bg-[#25b573] flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0f0f0f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <div className="w-[1px] h-8 bg-[#25b573]"></div>
            </div>
            <div className="flex-1 pb-4">
              <p className="text-[11px] font-semibold text-white">Submitted</p>
              <p className="text-[9px] text-gray-500">{dateTime}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-4 h-4 rounded-full border-2 border-[#25b573] bg-transparent"></div>
              <div className="w-[1px] h-8 bg-gray-800"></div>
            </div>
            <div className="flex-1 pb-4 pt-0.5">
              <p className="text-[11px] font-semibold text-white">Processing <span className="text-gray-500 font-normal">(~ 2 minutes)</span></p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-4 h-4 rounded-full border-2 border-gray-700 bg-transparent"></div>
            </div>
            <div className="flex-1 pt-0.5">
              <p className="text-[11px] font-semibold text-gray-500">Completed</p>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-4 pt-4 border-t border-white/5">
          <div className="flex justify-between items-center text-[10px]">
            <span className="text-gray-500">Fee</span>
            <span className="font-semibold text-gray-200">1.00 USDT</span>
          </div>
          <div className="flex justify-between items-center text-[10px]">
            <span className="text-gray-500">Time</span>
            <span className="font-semibold text-gray-200">{dateTime}</span>
          </div>
          <div className="flex justify-between items-center text-[10px]">
            <span className="text-gray-500">Network</span>
            <span className="font-semibold text-gray-200">TRC20</span>
          </div>
          <div className="flex justify-between items-center text-[10px]">
            <span className="text-gray-500">Withdrawal Account</span>
            <span className="font-semibold text-gray-200">Funding Account</span>
          </div>
          <div className="flex justify-between items-center text-[10px]">
            <span className="text-gray-500">Remarks</span>
            <span className="font-semibold text-gray-200">-</span>
          </div>
          <div className="flex justify-between items-start text-[10px]">
            <span className="text-gray-500 whitespace-nowrap mr-4">Address/ Account</span>
            <span className="font-semibold text-gray-200 text-right break-all leading-tight">{to} <span className="inline-block ml-1 opacity-50"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></span></span>
          </div>
        </div>
      </div>
    </div>
  );
};
/*  VIEW 7  –  ATM Withdrawal                                          */
/* ================================================================== */
const View7 = ({ sm, variation = 0, data = {} }) => {
  const amount = data.amount || '176.31';
  const to = data.to || 'afn.9995@gmail.com';
  const refNo = (data.refNo || '18Y7IVD54ET').replace('REF #: ', '');
  const date = data.transferDate || 'Aug 3, 2023';
  const expiry = data.expiryDate || 'Sep 2, 2023';
  const fromAcc = data.fromAccountName || 'Chequing';
  const fromNum = data.fromAccountNumber || '9687';

  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div className="text-[#f37021] font-bold" style={{ fontSize: 4 }}>Tangerine</div>
        <div style={{ fontSize: 5 }} className="font-bold text-[#f37021] mt-1">-${amount}</div>
      </div>
    );
  }

  return (
    <div className="bg-white flex-1 flex flex-col text-gray-900 relative">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 relative border-b border-gray-100">
        <div className="text-[#f37021]"><XIcon size={18} /></div>
        <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center font-bold text-[#f37021] text-sm tracking-tight">
          Tangerine <span className="text-[8px] ml-0.5 align-top">▶</span>
        </div>
        <div className="w-5"></div>
      </div>

      <div className="flex-1 overflow-y-auto pb-20 no-scrollbar">
        <div className="px-5 pt-6 pb-4">
          <h1 className="text-3xl font-light text-[#f37021]">-$ {amount}</h1>
        </div>

        <div className="px-4 space-y-4">
          {/* Card 1 */}
          <div className="border border-gray-200 rounded-lg p-3 relative">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-[9px] text-gray-500 uppercase font-semibold">Transaction Category</p>
                <p className="text-xs font-bold text-gray-800 mt-0.5">Uncategorized</p>
              </div>
              <div className="w-5 h-5 rounded-full bg-[#f37021] text-white flex items-center justify-center text-xs font-bold">?</div>
            </div>
            <div className="w-full h-[1px] bg-gray-100 my-2"></div>
            <div>
              <p className="text-[9px] text-gray-500 uppercase font-semibold">Confirmation Number <span className="text-gray-800 ml-1">{refNo}</span></p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="border border-gray-200 rounded-lg p-3 space-y-3">
            <div>
              <p className="text-[9px] text-gray-500 uppercase font-semibold">Status</p>
              <p className="text-xs font-bold text-gray-800 mt-0.5">Accepted</p>
            </div>
            <div className="w-full h-[1px] bg-gray-100"></div>
            <div>
              <p className="text-[9px] text-gray-500 uppercase font-semibold">from</p>
              <p className="text-xs font-bold text-gray-800 mt-0.5">{fromAcc} ****{fromNum.slice(-4)}</p>
            </div>
            <div className="w-full h-[1px] bg-gray-100"></div>
            <div>
              <p className="text-[9px] text-gray-500 uppercase font-semibold">Recipient information</p>
              <p className="text-xs font-bold text-gray-800 mt-0.5">{to}</p>
            </div>
            <div className="w-full h-[1px] bg-gray-100"></div>
            <div>
              <p className="text-[9px] text-gray-500 uppercase font-semibold">Transacation Type</p>
              <p className="text-xs text-gray-800 mt-0.5">Interac e-Transfer</p>
            </div>
            <div className="w-full h-[1px] bg-gray-100"></div>
            <div>
              <p className="text-[9px] text-gray-500 uppercase font-semibold">Transfer Type</p>
              <p className="text-xs text-gray-800 mt-0.5">Interac e-Transfer</p>
            </div>
            <div className="w-full h-[1px] bg-gray-100"></div>
            <div className="flex justify-between">
              <div>
                <p className="text-[9px] text-gray-500 uppercase font-semibold">Transaction Date</p>
                <p className="text-[10px] text-gray-800 mt-0.5">{data.transferDate || date}</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] text-gray-500 uppercase font-semibold">Expiry Date</p>
                <p className="text-[10px] text-gray-800 mt-0.5">{expiry}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 w-full p-4 bg-white border-t border-gray-200">
        <button className="w-full bg-[#f37021] text-white font-bold py-3 rounded-full text-sm">
          Done
        </button>
      </div>
    </div>
  );
};
/*  VIEW 8  –  Zelle Payment                                           */
/* ================================================================== */
const View8 = ({ sm, variation = 0, data = {} }) => {
  const amount = data.amount || '800';
  const to = data.to || 'ahmed';
  const email = data.email || 'afn.9993@gmail.com';
  const refNo = (data.refNo || 'V92AH5').replace('REF #: ', '');
  const date = data.transferDate || 'Aug 12, 2024';
  const time = data.time || '1:17 pm EDT';
  const fromAcc = data.fromAccountName || 'Chequing';
  const fromNum = data.fromAccountNumber || '1131';
  const balance = data.fromAccountBalance || '800.38';

  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div className="bg-[#0b63a8] w-full p-1 text-center text-white" style={{ fontSize: 4 }}>Money Sent!</div>
        <div style={{ fontSize: 5 }} className="font-bold text-gray-900 mt-1">${amount}</div>
      </div>
    );
  }

  return (
    <div className="bg-[#f4f5f7] flex-1 flex flex-col text-gray-900">
      {/* Header */}
      <div className="bg-[#0b63a8] text-white px-4 pb-3 pt-8 relative">
        <div className="absolute left-4 top-8"><BackArrow size={18} /></div>
        <h1 className="text-center font-bold text-sm">Send Money</h1>
        <div className="absolute right-4 top-8 w-5 h-5 rounded-full border border-white flex items-center justify-center text-xs font-bold text-white">?</div>
      </div>

      <div className="flex-1 overflow-y-auto bg-white no-scrollbar pb-6">
        <div className="flex flex-col items-center pt-8 px-6 text-center">
          <div className="w-12 h-12 rounded-full bg-[#3fb14e] text-white flex items-center justify-center mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <h2 className="text-xl text-gray-800 font-medium mb-1">Money Sent!</h2>
          <p className="text-[10px] text-gray-500 mb-6">{data.transferDate || date} at {time}</p>
          
          <p className="text-[10px] text-gray-600 leading-relaxed mb-4 text-left">
            Made a mistake? Cancel or edit an Interac e-Transfer in the <span className="font-bold">History tab</span> until it's accepted.
          </p>
          
          <a href="#" className="text-[#0b63a8] text-[11px] font-semibold mb-8 self-start">Cancel or edit an e-transfer</a>
        </div>

        <div className="px-6 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-gray-500">From</span>
            <span className="text-[11px] text-gray-800">{fromAcc} ({fromNum.slice(-4)})</span>
          </div>
          <div className="w-full border-t border-gray-100 border-dashed"></div>
          
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-gray-500">New Balance</span>
            <span className="text-[11px] text-gray-800">{balance}</span>
          </div>
          <div className="w-full border-t border-gray-100 border-dashed"></div>

          <div className="flex justify-between items-center">
            <span className="text-[11px] text-gray-500">Amount</span>
            <span className="text-[11px] text-gray-800">{amount}</span>
          </div>
          <div className="w-full border-t border-gray-100 border-dashed"></div>

          <div className="flex justify-between items-center">
            <span className="text-[11px] text-gray-500">To</span>
            <span className="text-[11px] text-gray-800">{to}</span>
          </div>
          <div className="w-full border-t border-gray-100 border-dashed"></div>

          <div className="flex justify-between items-center">
            <span className="text-[11px] text-gray-500">Email</span>
            <span className="text-[11px] text-gray-800">{email}</span>
          </div>
          <div className="w-full border-t border-gray-100 border-dashed"></div>

          <div className="flex justify-between items-center">
            <span className="text-[11px] text-gray-500">Notify Recipient By</span>
            <span className="text-[11px] text-gray-800">email</span>
          </div>
          <div className="w-full border-t border-gray-100 border-dashed"></div>

          <div className="flex justify-between items-center">
            <span className="text-[11px] text-gray-500">Confirmation #</span>
            <span className="text-[11px] text-gray-800 uppercase">{refNo}</span>
          </div>
        </div>

        <div className="px-6 mt-8">
          <button className="w-full bg-[#0b63a8] text-white font-semibold py-3.5 rounded text-xs">
            Send More Money
          </button>
        </div>
      </div>
      
      {/* Footer Navbar */}
      <div className="h-12 bg-white border-t border-gray-200 flex items-center justify-around px-2 pb-2 pt-1 text-[#0b63a8]">
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="M2 8h20"></path></svg>
         <div className="w-8 h-8 rounded-full bg-[#ffcc00] flex items-center justify-center -mt-4 shadow-lg text-white">
           <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
         </div>
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
      </div>
    </div>
  );
};
/*  VIEW 9  –  Apple Pay Receipt                                       */
/* ================================================================== */
const View9 = ({ sm, variation = 0, data = {} }) => {
  const stores = ['Apple Store', 'Whole Foods', 'Starbucks', 'Target', "Trader Joe's", 'Costco', 'Walgreens'];
  const amts = ['$1,299.00', '$67.43', '$5.75', '$142.38', '$89.12', '$234.50', '$18.99'];
  const cards = ['Visa ••4821', 'Mastercard ••7733', 'Amex ••1002', 'Visa ••9156', 'Discover ••3344', 'Visa ••2288', 'Mastercard ••6655'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 5 }} className="font-bold">🍎</div>
        <div style={{ fontSize: 4 }} className="font-semibold">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="flex items-center justify-between px-3 py-1 border-b border-gray-100">
        <span className="text-blue-500" style={{ fontSize: 9 }}>Done</span>
        <span className="font-semibold" style={{ fontSize: 10 }}> Pay</span>
        <ShareIcon size={12} />
      </div>
      <div className="flex-1 flex flex-col items-center pt-4 px-3 overflow-hidden">
        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mb-2" style={{ fontSize: 16 }}>🏬</div>
        <p className="font-semibold" style={{ fontSize: 10 }}>{stores[v]}</p>
        <p className="font-bold mt-1" style={{ fontSize: 20 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
        <p className="text-gray-400" style={{ fontSize: 8 }}>Aug 1, 2023 at 2:34 PM</p>
        <div className="w-full mt-3 space-y-1">
          <Row label="Card" value={cards[v]} />
          <Divider />
          <Row label="Status" value="Complete" bold />
          <Divider />
          <Row label="Transaction" value="#AP-99281740" />
        </div>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 10 –  Cash App                                                */
/* ================================================================== */
const View10 = ({ sm, variation = 0, data = {} }) => {
  const tags = ['$jasoncash', '$emilypay', '$mikemoney', '$lisasend', '$ryanquick', '$amandafast', '$joshflow'];
  const amts = ['$50.00', '$25.00', '$200.00', '$15.00', '$75.00', '$110.00', '$35.00'];
  const notes = ['Lunch 🍔', 'Concert tix 🎵', 'Utilities', 'Coffee ☕', 'Gas ⛽', 'Groceries 🛒', 'Parking 🅿️'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-green-500 flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 5 }} className="text-white font-bold">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
        <div style={{ fontSize: 3 }} className="text-white/70">Cash App</div>
      </div>
    );
  }
  return (
    <div className="bg-green-500 flex-1 flex flex-col text-white">
      <div className="flex items-center justify-between px-3 py-1">
        <XIcon size={12} />
        <span className="font-bold" style={{ fontSize: 11 }}>Cash App</span>
        <span style={{ fontSize: 9 }}>•••</span>
      </div>
      <div className="flex-1 flex flex-col items-center pt-4 px-3 overflow-hidden">
        <p className="font-bold" style={{ fontSize: 24 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
        <p className="opacity-80" style={{ fontSize: 9 }}>to {tags[v]}</p>
        <div className="bg-white/20 rounded-lg w-full p-2 mt-3">
          <div className="flex justify-between" style={{ fontSize: 8 }}>
            <span className="opacity-70">Note</span><span>{notes[v]}</span>
          </div>
          <div className="border-t border-white/20 my-1" />
          <div className="flex justify-between" style={{ fontSize: 8 }}>
            <span className="opacity-70">Status</span><span>✓ Completed</span>
          </div>
          <div className="border-t border-white/20 my-1" />
          <div className="flex justify-between" style={{ fontSize: 8 }}>
            <span className="opacity-70">Date</span><span>Aug 01, 2023</span>
          </div>
          <div className="border-t border-white/20 my-1" />
          <div className="flex justify-between" style={{ fontSize: 8 }}>
            <span className="opacity-70">Deposit</span><span>⚡ Instant</span>
          </div>
        </div>
        <button className="mt-2 w-full bg-white text-green-600 rounded-full py-1 font-semibold" style={{ fontSize: 9 }}>Share Receipt</button>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 11 –  Bank Statement Summary                                  */
/* ================================================================== */
const View11 = ({ sm, variation = 0, data = {} }) => {
  const months = ['July 2023', 'June 2023', 'May 2023', 'April 2023', 'March 2023', 'Feb 2023', 'Jan 2023'];
  const opens = ['$4,521.30', '$3,890.15', '$5,112.60', '$2,750.00', '$6,234.88', '$3,120.00', '$7,800.50'];
  const closes = ['$3,890.15', '$4,521.30', '$3,890.15', '$5,112.60', '$2,750.00', '$6,234.88', '$3,120.00'];
  const debits = ['$2,145.90', '$1,876.43', '$3,200.00', '$1,450.75', '$4,890.12', '$2,300.00', '$5,100.50'];
  const credits = ['$1,514.75', '$2,507.58', '$1,977.55', '$3,812.35', '$1,405.24', '$5,414.88', '$420.00'];
  const v = variation % months.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 4 }} className="text-gray-400">Statement</div>
        <div style={{ fontSize: 5 }} className="font-bold">{closes[v]}</div>
        <div style={{ fontSize: 3 }} className="text-gray-400">{months[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-blue-800 px-3 py-2 text-white">
        <div className="flex items-center gap-1">
          <BackArrow size={12} />
          <span className="font-bold" style={{ fontSize: 11 }}>Statement</span>
        </div>
        <p className="text-blue-200" style={{ fontSize: 8 }}>{months[v]}</p>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="bg-blue-50 rounded-lg p-2 mb-2">
          <div className="flex justify-between" style={{ fontSize: 9 }}>
            <div>
              <p className="text-gray-400" style={{ fontSize: 7 }}>Opening</p>
              <p className="font-bold">{opens[v]}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400" style={{ fontSize: 7 }}>Closing</p>
              <p className="font-bold">{closes[v]}</p>
            </div>
          </div>
        </div>
        <Row label="Total Debits" value={debits[v]} />
        <Divider />
        <Row label="Total Credits" value={credits[v]} />
        <Divider />
        <Row label="# Transactions" value="34" />
        <Divider />
        <Row label="Account" value="Chequing ••4821" />
        <Divider />
        <Row label="Avg Daily Bal" value="$4,205.73" />
        <div className="mt-2">
          <button className="w-full border border-blue-800 text-blue-800 rounded-lg py-1 flex items-center justify-center gap-1" style={{ fontSize: 8 }}>
            <DownloadIcon size={10} /> Download PDF
          </button>
        </div>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 12 –  Wire Transfer                                           */
/* ================================================================== */
const View12 = ({ sm, variation = 0, data = {} }) => {
  const amts = ['$25,000.00', '$10,500.00', '$50,000.00', '$7,250.00', '$15,000.00', '$32,800.00', '$4,100.00'];
  const swifts = ['BOFAUS3N', 'CHASUS33', 'WFBIUS6S', 'CITIUS33', 'HSBCUS33', 'DEUTDEFF', 'BNPAFRPP'];
  const beneficiaries = ['Global Trade Co.', 'Tech Solutions Inc.', 'Alpha Capital LLC', 'Pacific Holdings', 'Nordic Exports AB', 'EuroFinance GmbH', 'Atlas Corp'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 4 }} className="text-gray-400">WIRE</div>
        <div style={{ fontSize: 5 }} className="font-bold">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-gray-900 px-3 py-2 flex items-center text-white">
        <BackArrow size={12} />
        <span className="ml-2 font-bold" style={{ fontSize: 11 }}>Wire Transfer</span>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="flex items-center gap-1 mb-2">
          <CheckCircle size={14} color="#22c55e" />
          <span className="text-green-600 font-semibold" style={{ fontSize: 9 }}>Completed</span>
        </div>
        <p className="font-bold" style={{ fontSize: 16 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
        <p className="text-gray-400" style={{ fontSize: 7 }}>Aug 01, 2023 · International Wire</p>
        <div className="mt-2">
          <Row label="Beneficiary" value={beneficiaries[v]} bold />
          <Divider />
          <Row label="SWIFT/BIC" value={swifts[v]} />
          <Divider />
          <Row label="Acct #" value="****8827" />
          <Divider />
          <Row label="Intermediary" value="JPMorgan Chase" />
          <Divider />
          <Row label="Wire Fee" value="$35.00" />
          <Divider />
          <Row label="Reference" value="WR-20230801-4491" />
        </div>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 13 –  Venmo Payment                                           */
/* ================================================================== */
const View13 = ({ sm, variation = 0, data = {} }) => {
  const names = ['Jake Morrison', 'Lily Zhang', 'Noah Smith', 'Ava Wilson', 'Ethan Brown', 'Chloe Davis', 'Mason Lee'];
  const amts = ['$32.00', '$18.50', '$65.00', '$12.00', '$45.00', '$92.00', '$27.50'];
  const emojis = ['🍕', '🎬', '🏠', '☕', '🎉', '🎮', '🍣'];
  const notes = ['Pizza night', 'Movie tickets', 'Bills split', 'Coffee run', 'Birthday gift', 'Game night', 'Sushi dinner'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 7 }}>{emojis[v]}</div>
        <div style={{ fontSize: 4 }} className="font-bold text-blue-500">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-blue-500 px-3 py-1 flex items-center text-white">
        <BackArrow size={12} />
        <span className="ml-2 font-bold" style={{ fontSize: 11 }}>Venmo</span>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="flex items-start gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center" style={{ fontSize: 14 }}>{emojis[v]}</div>
          <div>
            <p className="font-semibold" style={{ fontSize: 10 }}>You paid {data.to || names[v]}</p>
            <p className="text-gray-400" style={{ fontSize: 7 }}>Aug 1 · Public 🌐</p>
          </div>
        </div>
        <p className="font-bold" style={{ fontSize: 16 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
        <p className="text-gray-600 my-1" style={{ fontSize: 9 }}>{emojis[v]} {notes[v]}</p>
        <div className="flex items-center gap-2 mt-1" style={{ fontSize: 8 }}>
          <span className="text-gray-400">❤️ 3</span>
          <span className="text-gray-400">💬 Comment</span>
        </div>
        <Divider />
        <Row label="From" value="Venmo balance" />
        <Row label="Status" value="✓ Complete" bold />
        <Row label="ID" value="3847291056483" />
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 14 –  Google Pay Receipt                                      */
/* ================================================================== */
const View14 = ({ sm, variation = 0, data = {} }) => {
  const merchants = ['Dominos Pizza', 'Uber Rides', 'Netflix', 'Flipkart', 'Swiggy', 'Zomato', 'BookMyShow'];
  const amts = ['₹549.00', '₹234.50', '₹199.00', '₹12,499.00', '₹386.00', '₹890.00', '₹450.00'];
  const upis = ['dominos@hdfcbank', 'uber@axisbank', 'netflix@icici', 'flipkart@sbi', 'swiggy@paytm', 'zomato@yesbank', 'bms@kotak'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div className="flex gap-[1px] mb-[2px]">
          {['bg-blue-500','bg-red-500','bg-yellow-400','bg-green-500'].map((c,i) => (
            <div key={i} className={`w-[3px] h-[3px] rounded-full ${c}`} />
          ))}
        </div>
        <div style={{ fontSize: 4 }} className="font-bold">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="px-3 py-1 flex items-center gap-2 border-b border-gray-100">
        <BackArrow size={12} />
        <div className="flex gap-[2px]">
          {['bg-blue-500','bg-red-500','bg-yellow-400','bg-green-500'].map((c,i) => (
            <div key={i} className={`w-[5px] h-[5px] rounded-full ${c}`} />
          ))}
        </div>
        <span className="font-medium" style={{ fontSize: 11 }}>Google Pay</span>
      </div>
      <div className="flex-1 px-3 pt-3 flex flex-col items-center overflow-hidden">
        <CheckCircle size={28} color="#1a73e8" />
        <p className="font-bold mt-1" style={{ fontSize: 16 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
        <p className="text-gray-500" style={{ fontSize: 8 }}>Paid to {merchants[v]}</p>
        <div className="w-full mt-3 bg-gray-50 rounded-lg p-2">
          <Row label="UPI ID" value={upis[v]} />
          <Divider />
          <Row label="Txn ID" value="T2308011234567" />
          <Divider />
          <Row label="Date" value="Aug 01, 2023" />
          <Divider />
          <Row label="Debited from" value="SBI ••9034" />
        </div>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 15 –  Stripe Invoice                                          */
/* ================================================================== */
const View15 = ({ sm, variation = 0, data = {} }) => {
  const companies = ['Acme Corp', 'Widget Labs', 'CloudSync Inc', 'DataFlow.io', 'Pixel Works', 'ByteForge', 'NeuralOps'];
  const invoiceNos = ['INV-2023-0842', 'INV-2023-1056', 'INV-2023-0331', 'INV-2023-0729', 'INV-2023-1188', 'INV-2023-1300', 'INV-2023-0055'];
  const totals = ['$2,499.00', '$899.00', '$4,200.00', '$1,650.00', '$3,750.00', '$5,600.00', '$1,100.00'];
  const v = variation % totals.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 4 }} className="text-purple-600 font-bold">stripe</div>
        <div style={{ fontSize: 5 }} className="font-bold">{data.amount ? (data.currency || "") + data.amount : totals[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-purple-900 px-3 py-2 text-white">
        <span className="font-bold" style={{ fontSize: 11 }}>stripe</span>
        <p className="text-purple-300" style={{ fontSize: 7 }}>Invoice {invoiceNos[v]}</p>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="flex justify-between items-center mb-2">
          <span className="font-semibold" style={{ fontSize: 10 }}>{companies[v]}</span>
          <span className="px-2 py-[2px] bg-green-100 text-green-700 rounded-full" style={{ fontSize: 7 }}>Paid</span>
        </div>
        <div className="border rounded-lg overflow-hidden" style={{ fontSize: 8 }}>
          <div className="bg-gray-50 px-2 py-1 flex justify-between font-semibold text-gray-500">
            <span>Item</span><span>Amount</span>
          </div>
          <div className="px-2 py-1 flex justify-between border-t">
            <span>Pro Plan (Annual)</span><span>$1,999.00</span>
          </div>
          <div className="px-2 py-1 flex justify-between border-t">
            <span>Add-on: API Access</span><span>$500.00</span>
          </div>
          <div className="px-2 py-1 flex justify-between border-t bg-gray-50 font-bold">
            <span>Total</span><span>{data.amount ? (data.currency || "") + data.amount : totals[v]}</span>
          </div>
        </div>
        <div className="mt-2">
          <Row label="Date" value="Aug 01, 2023" />
          <Row label="Payment" value="Visa ••4242" />
        </div>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 16 –  Western Union                                           */
/* ================================================================== */
const View16 = ({ sm, variation = 0, data = {} }) => {
  const mtcns = ['523-847-1902', '698-154-3027', '412-963-7851', '837-216-4098', '756-329-8140'];
  const senders = ['David Miller', 'Fatima Ahmed', 'Wei Huang', 'Rosa Garcia', 'Yusuf Ali'];
  const receivers = ['Ana Martinez', 'Tariq Hassan', 'Min-Jun Park', 'Pedro Santos', 'Aisha Bello'];
  const amts = ['$800.00', '$1,200.00', '$350.00', '$2,000.00', '$500.00'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-yellow-400 flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 3 }} className="font-bold text-black">WESTERN UNION</div>
        <div style={{ fontSize: 5 }} className="font-bold">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-yellow-400 px-3 py-2">
        <div className="flex items-center gap-1">
          <BackArrow size={12} />
          <span className="font-bold text-black" style={{ fontSize: 10 }}>WESTERN UNION</span>
        </div>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="text-center mb-2">
          <CheckCircle size={24} color="#eab308" />
          <p className="font-bold mt-1" style={{ fontSize: 14 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
          <p className="text-gray-400" style={{ fontSize: 7 }}>Money Sent Successfully</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2 mb-2">
          <p className="font-bold text-center" style={{ fontSize: 8 }}>MTCN Tracking #</p>
          <p className="font-mono font-bold text-center text-yellow-800" style={{ fontSize: 11 }}>{mtcns[v]}</p>
        </div>
        <Row label="Sender" value={senders[v]} />
        <Divider />
        <Row label="Receiver" value={receivers[v]} />
        <Divider />
        <Row label="Destination" value="Mexico" />
        <Divider />
        <Row label="Transfer Fee" value="$12.99" />
        <Divider />
        <Row label="Exchange Rate" value="1 USD = 17.15 MXN" />
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 17 –  Bitcoin Transaction                                     */
/* ================================================================== */
const View17 = ({ sm, variation = 0, data = {} }) => {
  const amts = ['0.0425 BTC', '0.1500 BTC', '0.0080 BTC', '1.2300 BTC', '0.0012 BTC', '0.5000 BTC', '0.0250 BTC'];
  const usds = ['$1,247.25', '$4,402.50', '$234.80', '$36,104.10', '$35.22', '$14,675.00', '$733.75'];
  const confs = ['6', '3', '12', '1', '24', '8', '2'];
  const blocks = ['801,234', '801,235', '801,230', '801,236', '801,228', '801,240', '801,238'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-orange-500 flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 5 }} className="text-white font-bold">₿</div>
        <div style={{ fontSize: 4 }} className="text-white">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-gray-950 flex-1 flex flex-col text-white">
      <div className="px-3 py-1 flex items-center gap-2 border-b border-gray-800">
        <BackArrow size={12} />
        <span className="font-bold text-orange-400" style={{ fontSize: 11 }}>₿ Bitcoin</span>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="flex items-center gap-1 mb-1">
          <span className="w-2 h-2 rounded-full bg-green-400" />
          <span className="text-green-400" style={{ fontSize: 8 }}>Confirmed</span>
        </div>
        <p className="font-bold text-orange-400" style={{ fontSize: 16 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
        <p className="text-gray-400" style={{ fontSize: 8 }}>≈ {usds[v]} USD</p>
        <div className="mt-2" style={{ fontSize: 8 }}>
          <div className="flex justify-between py-[2px]">
            <span className="text-gray-500">Wallet</span>
            <span className="text-gray-300 font-mono" style={{ fontSize: 7 }}>bc1qxy2k...c8g9rw</span>
          </div>
          <DividerDark />
          <div className="flex justify-between py-[2px]">
            <span className="text-gray-500">Confirmations</span>
            <span className="text-green-400">{confs[v]}/6</span>
          </div>
          <DividerDark />
          <div className="flex justify-between py-[2px]">
            <span className="text-gray-500">Block</span>
            <span className="text-gray-300 font-mono">{blocks[v]}</span>
          </div>
          <DividerDark />
          <div className="flex justify-between py-[2px]">
            <span className="text-gray-500">Network Fee</span>
            <span className="text-gray-300">0.00012 BTC</span>
          </div>
          <DividerDark />
          <div className="flex justify-between py-[2px]">
            <span className="text-gray-500">Date</span>
            <span className="text-gray-300">Aug 01, 2023</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 18 –  Loan Payment                                            */
/* ================================================================== */
const View18 = ({ sm, variation = 0, data = {} }) => {
  const emis = ['$1,245.67', '$876.30', '$2,100.00', '$543.21', '$1,890.45'];
  const principals = ['$892.41', '$612.05', '$1,560.00', '$398.15', '$1,402.33'];
  const interests = ['$353.26', '$264.25', '$540.00', '$145.06', '$488.12'];
  const remaining = ['$145,230.00', '$78,450.00', '$210,000.00', '$34,560.00', '$165,890.00'];
  const v = variation % emis.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 4 }} className="text-gray-400">EMI Paid</div>
        <div style={{ fontSize: 5 }} className="font-bold">{emis[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-teal-700 px-3 py-2 text-white">
        <div className="flex items-center gap-1">
          <BackArrow size={12} />
          <span className="font-bold" style={{ fontSize: 11 }}>Loan Payment</span>
        </div>
        <p className="text-teal-200" style={{ fontSize: 7 }}>Personal Loan #PL-20210845</p>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="text-center mb-2">
          <p className="text-gray-400" style={{ fontSize: 7 }}>EMI Payment</p>
          <p className="font-bold" style={{ fontSize: 16 }}>{emis[v]}</p>
          <span className="px-2 py-[1px] bg-green-100 text-green-700 rounded-full" style={{ fontSize: 7 }}>✓ Paid</span>
        </div>
        <div className="bg-teal-50 rounded-lg p-2 mb-2">
          <div className="flex justify-between" style={{ fontSize: 8 }}>
            <div className="text-center">
              <p className="text-gray-400" style={{ fontSize: 6 }}>Principal</p>
              <p className="font-bold">{principals[v]}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400" style={{ fontSize: 6 }}>Interest</p>
              <p className="font-bold">{interests[v]}</p>
            </div>
          </div>
        </div>
        <Row label="Payment Date" value="Aug 01, 2023" />
        <Divider />
        <Row label="Remaining Balance" value={remaining[v]} bold />
        <Divider />
        <Row label="EMI #" value="18 of 60" />
        <Divider />
        <Row label="Next Due" value="Sep 01, 2023" />
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 19 –  Credit Card Statement                                   */
/* ================================================================== */
const View19 = ({ sm, variation = 0, data = {} }) => {
  const totals = ['$3,247.89', '$1,560.45', '$5,890.12', '$876.33', '$2,134.67'];
  const mins = ['$97.44', '$46.81', '$176.70', '$26.29', '$64.04'];
  const v = variation % totals.length;
  if (sm) {
    return (
      <div className="bg-gray-900 flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 4 }} className="text-gray-400">•••• 4821</div>
        <div style={{ fontSize: 5 }} className="font-bold text-white">{data.amount ? (data.currency || "") + data.amount : totals[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-gray-900 px-3 py-2 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <BackArrow size={12} />
            <span className="font-bold" style={{ fontSize: 11 }}>Statement</span>
          </div>
          <span className="text-gray-400" style={{ fontSize: 8 }}>Visa •••4821</span>
        </div>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="text-center mb-2">
          <p className="text-gray-400" style={{ fontSize: 7 }}>Total Balance</p>
          <p className="font-bold" style={{ fontSize: 16 }}>{data.amount ? (data.currency || "") + data.amount : totals[v]}</p>
          <p className="text-red-500" style={{ fontSize: 7 }}>Min. due: {mins[v]} by Aug 15</p>
        </div>
        <p className="font-semibold mb-1" style={{ fontSize: 8 }}>Recent Transactions</p>
        <div className="space-y-[3px]" style={{ fontSize: 8 }}>
          {[
            { name: 'Amazon.com', amt: '-$67.99', d: 'Jul 30' },
            { name: 'Uber Eats', amt: '-$34.50', d: 'Jul 29' },
            { name: 'Payment - Thank You', amt: '+$500.00', d: 'Jul 28' },
            { name: 'Netflix', amt: '-$15.99', d: 'Jul 27' },
          ].map((tx, i) => (
            <div key={i} className="flex justify-between py-[2px] border-b border-gray-50">
              <div>
                <p className="font-medium">{tx.name}</p>
                <p className="text-gray-400" style={{ fontSize: 6 }}>{tx.d}</p>
              </div>
              <span className={tx.amt.startsWith('+') ? 'text-green-600' : ''}>{tx.amt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 20 –  Ethereum Transaction                                    */
/* ================================================================== */
const View20 = ({ sm, variation = 0, data = {} }) => {
  const amts = ['2.5 ETH', '0.85 ETH', '10.0 ETH', '0.15 ETH', '1.2 ETH', '5.0 ETH', '0.42 ETH'];
  const usds = ['$4,625.00', '$1,572.50', '$18,500.00', '$277.50', '$2,220.00', '$9,250.00', '$777.00'];
  const gases = ['0.0042 ETH', '0.0031 ETH', '0.0058 ETH', '0.0019 ETH', '0.0037 ETH', '0.0063 ETH', '0.0025 ETH'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-purple-900 flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 5 }} className="text-purple-300 font-bold">Ξ</div>
        <div style={{ fontSize: 4 }} className="text-white">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-gray-950 flex-1 flex flex-col text-white">
      <div className="px-3 py-1 flex items-center gap-2 border-b border-gray-800">
        <BackArrow size={12} />
        <span className="font-bold text-purple-400" style={{ fontSize: 11 }}>Ξ Ethereum</span>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="flex items-center gap-1 mb-1">
          <span className="w-2 h-2 rounded-full bg-green-400" />
          <span className="text-green-400" style={{ fontSize: 8 }}>Success</span>
        </div>
        <p className="font-bold text-purple-400" style={{ fontSize: 16 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
        <p className="text-gray-400" style={{ fontSize: 8 }}>≈ {usds[v]} USD</p>
        <div className="mt-2" style={{ fontSize: 8 }}>
          <div className="flex justify-between py-[2px]">
            <span className="text-gray-500">From</span>
            <span className="text-gray-300 font-mono" style={{ fontSize: 7 }}>0x742d35C...1aE0b6</span>
          </div>
          <DividerDark />
          <div className="flex justify-between py-[2px]">
            <span className="text-gray-500">To (Contract)</span>
            <span className="text-gray-300 font-mono" style={{ fontSize: 7 }}>0xdAC17F...306D72</span>
          </div>
          <DividerDark />
          <div className="flex justify-between py-[2px]">
            <span className="text-gray-500">Gas Fee</span>
            <span className="text-gray-300">{gases[v]}</span>
          </div>
          <DividerDark />
          <div className="flex justify-between py-[2px]">
            <span className="text-gray-500">Token</span>
            <span className="text-purple-300">ERC-20 Transfer</span>
          </div>
          <DividerDark />
          <div className="flex justify-between py-[2px]">
            <span className="text-gray-500">Nonce</span>
            <span className="text-gray-300">142</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 21 –  MoneyGram Receipt                                       */
/* ================================================================== */
const View21 = ({ sm, variation = 0, data = {} }) => {
  const refs = ['31847290', '42958301', '53069412', '64170523', '75281634'];
  const amts = ['$600.00', '$1,500.00', '$250.00', '$3,000.00', '$450.00'];
  const receivers = ['Maria Gonzalez', 'Ahmed Hassan', 'Li Wei', 'Olga Petrov', 'Kwame Asante'];
  const countries = ['Philippines', 'Egypt', 'China', 'Ukraine', 'Ghana'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-red-600 flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 3 }} className="text-white font-bold">MoneyGram</div>
        <div style={{ fontSize: 5 }} className="text-white font-bold">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-red-600 px-3 py-2 text-white">
        <div className="flex items-center gap-1">
          <BackArrow size={12} />
          <span className="font-bold" style={{ fontSize: 11 }}>MoneyGram</span>
        </div>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="text-center mb-2">
          <CheckCircle size={24} color="#dc2626" />
          <p className="font-bold mt-1" style={{ fontSize: 14 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
          <p className="text-gray-400" style={{ fontSize: 7 }}>Transfer Sent</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-2 mb-2 text-center">
          <p className="text-gray-500" style={{ fontSize: 7 }}>Reference Number</p>
          <p className="font-mono font-bold text-red-700" style={{ fontSize: 11 }}>{data.refNo || refs[v]}</p>
        </div>
        <Row label="Receiver" value={receivers[v]} />
        <Divider />
        <Row label="Country" value={countries[v]} />
        <Divider />
        <Row label="Exchange Rate" value="1 USD = 55.70 PHP" />
        <Divider />
        <Row label="Fee" value="$9.99" />
        <Divider />
        <Row label="Date" value="Aug 01, 2023" />
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 22 –  Check Deposit                                           */
/* ================================================================== */
const View22 = ({ sm, variation = 0, data = {} }) => {
  const amts = ['$2,450.00', '$875.50', '$5,000.00', '$340.00', '$1,200.00'];
  const froms = ['ABC Corporation', 'State Farm', 'US Treasury', 'John Smith', 'XYZ Holdings'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 4 }} className="text-gray-400">Check</div>
        <div style={{ fontSize: 5 }} className="font-bold">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-blue-700 px-3 py-2 text-white flex items-center gap-1">
        <BackArrow size={12} />
        <span className="font-bold" style={{ fontSize: 11 }}>Mobile Deposit</span>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="flex items-center gap-1 mb-2">
          <CheckCircle size={16} color="#1d4ed8" />
          <span className="text-blue-700 font-semibold" style={{ fontSize: 9 }}>Deposit Received</span>
        </div>
        <p className="font-bold" style={{ fontSize: 16 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
        <p className="text-gray-400 mb-2" style={{ fontSize: 7 }}>Check from {froms[v]}</p>
        <div className="bg-gray-100 rounded-lg h-12 flex items-center justify-center mb-2">
          <span className="text-gray-400" style={{ fontSize: 8 }}>📄 Check Image</span>
        </div>
        <Row label="Deposited to" value="Checking ••4821" />
        <Divider />
        <Row label="Hold Period" value="2 Business Days" />
        <Divider />
        <Row label="Available" value="Aug 03, 2023" bold />
        <Divider />
        <Row label="Check #" value="1047" />
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 23 –  Stock Trade                                             */
/* ================================================================== */
const View23 = ({ sm, variation = 0, data = {} }) => {
  const actions = ['Buy', 'Sell', 'Buy', 'Sell', 'Buy', 'Buy', 'Sell'];
  const tickers = ['AAPL', 'TSLA', 'MSFT', 'GOOGL', 'AMZN', 'NVDA', 'META'];
  const shares = ['10', '5', '25', '3', '15', '8', '20'];
  const prices = ['$193.22', '$267.43', '$338.11', '$128.45', '$134.68', '$450.12', '$312.50'];
  const totals = ['$1,932.20', '$1,337.15', '$8,452.75', '$385.35', '$2,020.20', '$3,600.96', '$6,250.00'];
  const colors = ['text-green-600', 'text-red-500', 'text-green-600', 'text-red-500', 'text-green-600', 'text-green-600', 'text-red-500'];
  const v = variation % tickers.length;
  if (sm) {
    return (
      <div className="bg-black flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 5 }} className="text-green-400 font-bold">{tickers[v]}</div>
        <div style={{ fontSize: 4 }} className="text-white">{data.amount ? (data.currency || "") + data.amount : totals[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-gray-950 flex-1 flex flex-col text-white">
      <div className="px-3 py-1 flex items-center gap-2 border-b border-gray-800">
        <BackArrow size={12} />
        <span className="font-bold" style={{ fontSize: 11 }}>Order Filled</span>
      </div>
      <div className="flex-1 px-3 pt-3 overflow-hidden">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center font-bold" style={{ fontSize: 8 }}>{tickers[v]}</div>
          <div>
            <p className="font-bold" style={{ fontSize: 12 }}>{tickers[v]}</p>
            <p className={`${colors[v]} font-semibold`} style={{ fontSize: 8 }}>{actions[v]} Order</p>
          </div>
        </div>
        <p className="font-bold" style={{ fontSize: 18 }}>{data.amount ? (data.currency || "") + data.amount : totals[v]}</p>
        <p className="text-gray-400" style={{ fontSize: 7 }}>Aug 01, 2023 at 10:32 AM ET</p>
        <div className="mt-3" style={{ fontSize: 8 }}>
          <div className="flex justify-between py-[2px]">
            <span className="text-gray-500">Shares</span>
            <span>{shares[v]}</span>
          </div>
          <DividerDark />
          <div className="flex justify-between py-[2px]">
            <span className="text-gray-500">Price per Share</span>
            <span>{prices[v]}</span>
          </div>
          <DividerDark />
          <div className="flex justify-between py-[2px]">
            <span className="text-gray-500">Order Type</span>
            <span>Market</span>
          </div>
          <DividerDark />
          <div className="flex justify-between py-[2px]">
            <span className="text-gray-500">Commission</span>
            <span className="text-green-400">$0.00</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 24 –  Insurance Premium                                       */
/* ================================================================== */
const View24 = ({ sm, variation = 0, data = {} }) => {
  const policies = ['POL-HM-2023-4821', 'POL-AU-2023-7733', 'POL-LF-2023-1002', 'POL-HE-2023-9156', 'POL-RN-2023-3344'];
  const types = ['Homeowners', 'Auto', 'Life', 'Health', 'Renters'];
  const totals = ['$1,450.00', '$890.00', '$245.00', '$520.00', '$165.00'];
  const periods = ['Aug 2023 – Aug 2024', 'Sep 2023 – Sep 2024', 'Jul 2023 – Jul 2024', 'Jan 2024 – Jan 2025', 'Aug 2023 – Feb 2024'];
  const v = variation % totals.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 4 }}>🛡️</div>
        <div style={{ fontSize: 5 }} className="font-bold">{data.amount ? (data.currency || "") + data.amount : totals[v]}</div>
        <div style={{ fontSize: 3 }} className="text-gray-400">{types[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-blue-600 px-3 py-2 text-white">
        <div className="flex items-center gap-1">
          <BackArrow size={12} />
          <span className="font-bold" style={{ fontSize: 11 }}>Insurance</span>
        </div>
        <p className="text-blue-200" style={{ fontSize: 7 }}>{types[v]} Insurance</p>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="text-center mb-2">
          <p className="text-gray-400" style={{ fontSize: 7 }}>Premium Paid</p>
          <p className="font-bold" style={{ fontSize: 16 }}>{data.amount ? (data.currency || "") + data.amount : totals[v]}</p>
          <span className="px-2 py-[1px] bg-green-100 text-green-700 rounded-full" style={{ fontSize: 7 }}>✓ Active</span>
        </div>
        <Row label="Policy #" value={policies[v]} />
        <Divider />
        <Row label="Coverage Period" value={periods[v]} />
        <Divider />
        <Row label="Coverage Amt" value="$500,000" />
        <Divider />
        <Row label="Deductible" value="$1,000" />
        <Divider />
        <Row label="Payment" value="Visa ••4821" />
        <Divider />
        <Row label="Date" value="Aug 01, 2023" />
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 25 –  Utility Bill Payment                                    */
/* ================================================================== */
const View25 = ({ sm, variation = 0, data = {} }) => {
  const utils = ['Electric', 'Gas', 'Water', 'Internet', 'Phone'];
  const companies = ['ConEdison', 'National Grid', 'City Water Co.', 'Spectrum', 'Verizon'];
  const amts = ['$142.67', '$78.30', '$45.12', '$89.99', '$95.00'];
  const accts = ['4821-7733-001', '9156-3344-002', '6789-1234-003', '2345-6789-004', '8901-2345-005'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 4 }} className="text-gray-500">{utils[v]}</div>
        <div style={{ fontSize: 5 }} className="font-bold">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-green-700 px-3 py-2 text-white flex items-center gap-1">
        <BackArrow size={12} />
        <span className="font-bold" style={{ fontSize: 11 }}>{companies[v]}</span>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="flex items-center gap-1 mb-2">
          <CheckCircle size={16} color="#15803d" />
          <span className="text-green-700 font-semibold" style={{ fontSize: 9 }}>Payment Received</span>
        </div>
        <p className="font-bold" style={{ fontSize: 16 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
        <p className="text-gray-400 mb-2" style={{ fontSize: 7 }}>{utils[v]} Bill - Aug 2023</p>
        <Row label="Account #" value={accts[v]} />
        <Divider />
        <Row label="Meter Reading" value="45,821 kWh" />
        <Divider />
        <Row label="Usage" value="892 kWh" />
        <Divider />
        <Row label="Rate" value="$0.16/kWh" />
        <Divider />
        <Row label="Due Date" value="Aug 15, 2023" />
        <Divider />
        <Row label="Status" value="✓ Paid on time" bold />
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 26 –  Rent Payment                                            */
/* ================================================================== */
const View26 = ({ sm, variation = 0, data = {} }) => {
  const addresses = ['142 Oak St, Apt 3B', '89 Elm Ave, Unit 12', '250 Main St #5', '17 Park Rd, Suite 8', '63 River Dr, Apt 1A'];
  const landlords = ['Maple Properties LLC', 'Greenfield Mgmt', 'Urban Living Co.', 'Skyline Realty', 'Harbor Estates'];
  const amts = ['$1,850.00', '$2,100.00', '$1,400.00', '$2,750.00', '$1,200.00'];
  const months = ['August 2023', 'September 2023', 'July 2023', 'August 2023', 'October 2023'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 5 }}>🏠</div>
        <div style={{ fontSize: 5 }} className="font-bold">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
        <div style={{ fontSize: 3 }} className="text-gray-400">Rent</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-indigo-700 px-3 py-2 text-white flex items-center gap-1">
        <BackArrow size={12} />
        <span className="font-bold" style={{ fontSize: 11 }}>Rent Payment</span>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="text-center mb-2">
          <CheckCircle size={24} color="#4338ca" />
          <p className="font-bold mt-1" style={{ fontSize: 16 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
          <p className="text-gray-400" style={{ fontSize: 7 }}>Rent for {months[v]}</p>
        </div>
        <Row label="Property" value={addresses[v]} />
        <Divider />
        <Row label="Landlord" value={landlords[v]} />
        <Divider />
        <Row label="Rent" value={data.amount ? (data.currency || "") + data.amount : amts[v]} />
        <Divider />
        <Row label="Late Fee" value="$0.00" />
        <Divider />
        <Row label="Paid via" value="ACH Transfer" />
        <Divider />
        <Row label="Conf #" value="RNT-20230801-482" />
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 27 –  HK FPS Transfer (Hong Kong)                             */
/* ================================================================== */
const View27 = ({ sm, variation = 0, data = {} }) => {
  const amts = ['HK$5,280.00', 'HK$12,000.00', 'HK$850.00', 'HK$3,600.00', 'HK$28,500.00'];
  const names = ['陳大文', '李美玲', '黃偉明', '張小芳', '王家輝'];
  const banks = ['HSBC', 'Hang Seng', 'Bank of China (HK)', 'Standard Chartered', 'DBS'];
  const refs = ['FPS-20230801-48291', 'FPS-20230802-59302', 'FPS-20230803-60413', 'FPS-20230804-71524', 'FPS-20230805-82635'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 4 }} className="text-red-600 font-bold">FPS</div>
        <div style={{ fontSize: 4 }} className="font-bold">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
        <div style={{ fontSize: 3 }} className="text-gray-400">轉數快</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-red-600 px-3 py-2 text-white">
        <div className="flex items-center gap-1">
          <BackArrow size={12} />
          <span className="font-bold" style={{ fontSize: 11 }}>轉數快 FPS</span>
        </div>
        <p className="text-red-200" style={{ fontSize: 7 }}>Faster Payment System</p>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="text-center mb-2">
          <CheckCircle size={24} color="#dc2626" />
          <p className="font-bold mt-1" style={{ fontSize: 16 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
          <p className="text-green-600 font-medium" style={{ fontSize: 8 }}>已成功入賬至收款人賬戶</p>
        </div>
        <p className="font-semibold mb-1" style={{ fontSize: 9 }}>交易詳情</p>
        <Row label="收款人" value={data.to || names[v]} bold />
        <Divider />
        <Row label="收款銀行" value={banks[v]} />
        <Divider />
        <Row label="Reference" value={data.refNo || refs[v]} />
        <Divider />
        <Row label="Date" value="Aug 01, 2023" />
        <Divider />
        <Row label="From" value={`${banks[(v + 1) % banks.length]} ••8827`} />
        <Divider />
        <Row label="Fee" value="Free" bold />
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 28 –  China UnionPay / Alipay style                           */
/* ================================================================== */
const View28 = ({ sm, variation = 0, data = {} }) => {
  const amts = ['¥2,580.00', '¥680.00', '¥15,900.00', '¥320.50', '¥8,800.00'];
  const merchants = ['淘寶網', '美團外賣', '京東商城', '拼多多', '滴滴出行'];
  const orders = ['2023080148291034', '2023080259302145', '2023080360413256', '2023080471524367', '2023080582635478'];
  const v = variation % amts.length;
  if (sm) {
    return (
      <div className="bg-blue-600 flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 3 }} className="text-white/80">銀聯</div>
        <div style={{ fontSize: 5 }} className="text-white font-bold">{data.amount ? (data.currency || "") + data.amount : amts[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-gradient-to-r from-blue-700 to-red-600 px-3 py-2 text-white">
        <div className="flex items-center gap-1">
          <BackArrow size={12} />
          <span className="font-bold" style={{ fontSize: 11 }}>銀聯支付 UnionPay</span>
        </div>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="text-center mb-2">
          <CheckCircle size={24} color="#1d4ed8" />
          <p className="font-bold mt-1" style={{ fontSize: 16 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
          <p className="text-green-600 font-medium" style={{ fontSize: 8 }}>支付成功</p>
        </div>
        <Row label="商戶" value={merchants[v]} bold />
        <Divider />
        <Row label="訂單號" value={orders[v]} />
        <Divider />
        <Row label="付款方式" value="銀聯信用卡 ••6218" />
        <Divider />
        <Row label="交易時間" value="2023-08-01 14:32" />
        <Divider />
        <Row label="狀態" value="✓ 交易成功" bold />
        <div className="mt-2 bg-blue-50 rounded-lg p-2 text-center">
          <p className="text-gray-500" style={{ fontSize: 7 }}>八達通自動增值</p>
          <p className="text-blue-700 font-bold" style={{ fontSize: 9 }}>Octopus Auto Top-up: $250.00</p>
        </div>
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 29 –  Subscription Invoice                                    */
/* ================================================================== */
const View29 = ({ sm, variation = 0, data = {} }) => {
  const services = ['Notion Pro', 'Figma Team', 'Slack Business+', 'GitHub Enterprise', 'Vercel Pro', 'Linear', 'Supabase Pro'];
  const plans = ['Pro Plan', 'Professional', 'Business+', 'Enterprise', 'Pro', 'Standard', 'Pro'];
  const amts = ['$10.00/mo', '$15.00/mo', '$12.50/mo', '$21.00/mo', '$20.00/mo', '$8.00/mo', '$25.00/mo'];
  const totals = ['$10.00', '$15.00', '$12.50', '$21.00', '$20.00', '$8.00', '$25.00'];
  const renewals = ['Sep 01, 2023', 'Sep 01, 2023', 'Sep 15, 2023', 'Sep 01, 2023', 'Aug 28, 2023', 'Sep 05, 2023', 'Sep 10, 2023'];
  const v = variation % totals.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 4 }} className="text-gray-500">{services[v]}</div>
        <div style={{ fontSize: 5 }} className="font-bold">{data.amount ? (data.currency || "") + data.amount : totals[v]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-gray-900 px-3 py-2 text-white flex items-center gap-1">
        <BackArrow size={12} />
        <span className="font-bold" style={{ fontSize: 11 }}>{services[v]}</span>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="font-bold" style={{ fontSize: 12 }}>{plans[v]}</p>
            <p className="text-gray-400" style={{ fontSize: 7 }}>{data.amount ? (data.currency || "") + data.amount : amts[v]}</p>
          </div>
          <span className="px-2 py-[1px] bg-green-100 text-green-700 rounded-full" style={{ fontSize: 7 }}>Active</span>
        </div>
        <div className="border rounded-lg overflow-hidden mb-2" style={{ fontSize: 8 }}>
          <div className="bg-gray-50 px-2 py-1 flex justify-between font-semibold text-gray-500">
            <span>Description</span><span>Amount</span>
          </div>
          <div className="px-2 py-1 flex justify-between border-t">
            <span>{plans[v]} - Monthly</span><span>{data.amount ? (data.currency || "") + data.amount : totals[v]}</span>
          </div>
          <div className="px-2 py-1 flex justify-between border-t">
            <span>Tax</span><span>$0.00</span>
          </div>
          <div className="px-2 py-1 flex justify-between border-t bg-gray-50 font-bold">
            <span>Total</span><span>{data.amount ? (data.currency || "") + data.amount : totals[v]}</span>
          </div>
        </div>
        <Row label="Billing Cycle" value="Monthly" />
        <Divider />
        <Row label="Next Renewal" value={renewals[v]} />
        <Divider />
        <Row label="Payment" value="Visa ••4242" />
        <Divider />
        <Row label="Invoice #" value="SUB-2023-08-001" />
      </div>
    </div>
  );
};

/* ================================================================== */
/*  VIEW 30 –  Currency Exchange                                       */
/* ================================================================== */
const View30 = ({ sm, variation = 0, data = {} }) => {
  const froms = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'HKD', 'SGD'];
  const tos = ['EUR', 'JPY', 'USD', 'GBP', 'USD', 'CNY', 'MYR'];
  const rates = ['1 USD = 0.9215 EUR', '1 EUR = 157.42 JPY', '1 GBP = 1.2845 USD', '1 CAD = 0.5876 GBP', '1 AUD = 0.6534 USD', '1 HKD = 0.9178 CNY', '1 SGD = 3.4200 MYR'];
  const solds = ['$2,000.00 USD', '€1,500.00 EUR', '£3,000.00 GBP', '$5,000.00 CAD', 'A$4,000.00 AUD', 'HK$10,000.00', 'S$3,000.00'];
  const boughts = ['€1,843.00 EUR', '¥236,130 JPY', '$3,853.50 USD', '£2,938.00 GBP', '$2,613.60 USD', '¥9,178.00 CNY', 'RM10,260.00 MYR'];
  const commissions = ['$12.50', '€8.75', '£15.00', '$18.50', 'A$11.25', 'HK$50.00', 'S$8.00'];
  const v = variation % solds.length;
  if (sm) {
    return (
      <div className="bg-white flex-1 flex flex-col items-center justify-center p-1">
        <div style={{ fontSize: 4 }} className="text-gray-500">{froms[v]}→{tos[v]}</div>
        <div style={{ fontSize: 5 }} className="font-bold">{boughts[v].split(' ')[0]}</div>
      </div>
    );
  }
  return (
    <div className="bg-white flex-1 flex flex-col">
      <div className="bg-emerald-700 px-3 py-2 text-white flex items-center gap-1">
        <BackArrow size={12} />
        <span className="font-bold" style={{ fontSize: 11 }}>Currency Exchange</span>
      </div>
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="flex items-center gap-1 mb-2">
          <CheckCircle size={16} color="#047857" />
          <span className="text-emerald-700 font-semibold" style={{ fontSize: 9 }}>Exchange Complete</span>
        </div>
        <div className="bg-emerald-50 rounded-lg p-2 mb-2">
          <div className="flex justify-between items-center" style={{ fontSize: 9 }}>
            <div>
              <p className="text-gray-400" style={{ fontSize: 7 }}>Sold</p>
              <p className="font-bold">{solds[v]}</p>
            </div>
            <span className="text-emerald-600 text-lg">→</span>
            <div className="text-right">
              <p className="text-gray-400" style={{ fontSize: 7 }}>Bought</p>
              <p className="font-bold">{boughts[v]}</p>
            </div>
          </div>
        </div>
        <Row label="Rate" value={rates[v]} bold />
        <Divider />
        <Row label="Commission" value={commissions[v]} />
        <Divider />
        <Row label="Date" value="Aug 01, 2023" />
        <Divider />
        <Row label="Reference" value="FX-20230801-9127" />
        <Divider />
        <Row label="Settled to" value="Multi-currency Acct" />
      </div>
    </div>
  );
};

/* ================================================================== */
/*  Template registry                                                  */
/* ================================================================== */
const VIEWS = {
  1: View1, 2: View2, 3: View3, 4: View4, 5: View5,
  6: View6, 7: View7, 8: View8, 9: View9, 10: View10,
  11: View11, 12: View12, 13: View13, 14: View14, 15: View15,
  16: View16, 17: View17, 18: View18, 19: View19, 20: View20,
  21: View21, 22: View22, 23: View23, 24: View24, 25: View25,
  26: View26, 27: View27, 28: View28, 29: View29, 30: View30,
};

/* ================================================================== */
/*  Dimension presets                                                   */
/* ================================================================== */
const SIZES = {
  sm: { w: 60,  h: 120, round: 8,  bezel: 2 },
  md: { w: 140, h: 280, round: 14, bezel: 4 },
  lg: { w: 300, h: 640, round: 28, bezel: 8 },
};

/* ================================================================== */
/*  Main exported component                                            */
/* ================================================================== */
export function ReceiptPhone({ viewId = 1, scale = 'lg', data = {} }) {
  const normalised = ((viewId - 1) % 30) + 1;
  const variation = Math.floor((viewId - 1) / 30);
  const ViewComponent = VIEWS[normalised];
  const s = SIZES[scale] || SIZES.lg;
  const isSm = scale === 'sm';
  const statusDark = [3, 10, 17, 20, 23].includes(normalised);

  return (
    <div
      className="bg-gray-900 flex flex-col overflow-hidden shadow-xl flex-shrink-0"
      style={{
        width: s.w,
        height: s.h,
        borderRadius: s.round,
        padding: s.bezel,
      }}
    >
      {/* inner screen */}
      <div
        className="bg-white flex-1 flex flex-col overflow-hidden"
        style={{ borderRadius: s.round - s.bezel }}
      >
        <StatusBar dark={statusDark} sm={isSm} data={data} />
        <ViewComponent sm={isSm} variation={variation} data={data} />
      </div>
    </div>
  );
}

export default ReceiptPhone;
