'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  CheckCircle, 
  AlertCircle, 
  ArrowLeft, 
  ShieldCheck,
  Calendar,
  DollarSign,
  User,
  Hash,
  Mail
} from 'lucide-react';
import Link from 'next/link';

export default function VerifyReceipt() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;

  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchReceipt();
    }
  }, [id]);

  const fetchReceipt = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/receipts/${id}`);
      if (res.ok) {
        const data = await res.json();
        setReceipt(data);
      } else {
        setError('Invalid receipt or verification record not found.');
      }
    } catch (e) {
      setError('Connection error verifying receipt.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-950 text-white">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-500/20 border-t-emerald-500"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen w-screen flex items-center justify-center relative overflow-hidden bg-[#070b13] text-slate-100">
      {/* Background radial glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] aspect-square rounded-full bg-purple-600/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] aspect-square rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-[480px] px-5 z-10 animate-[cardAppear_0.8s_cubic-bezier(0.16,1,0.3,1)_forwards]">
        
        {/* Verification Card */}
        <div className="relative overflow-hidden rounded-3xl border border-white/8 bg-slate-950/40 p-8 md:p-10 shadow-2xl backdrop-blur-3xl">
          <div className="absolute top-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent"></div>

          {/* Back button */}
          <Link href="/login" className="absolute top-6 left-6 text-slate-500 hover:text-white transition flex items-center gap-1.5 text-xs font-bold">
            <ArrowLeft className="h-3.5 w-3.5" /> Login
          </Link>

          {receipt ? (
            <div className="text-center mt-4">
              {/* Success Badge */}
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-lg shadow-emerald-500/5">
                <ShieldCheck className="h-9 w-9 drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
              </div>
              
              <h1 className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-xl font-extrabold tracking-wider text-transparent">
                VERIFIED TRANSACTION
              </h1>
              <p className="mt-1 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Digital Audit Hash Validated</p>

              {/* Receipt info details list */}
              <div className="mt-8 space-y-4 text-left border-y border-white/5 py-6">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5"><Hash className="h-3.5 w-3.5" /> ID</span>
                  <span className="font-extrabold text-emerald-400">{receipt.id}</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5"><DollarSign className="h-3.5 w-3.5" /> Amount</span>
                  <span className="font-extrabold text-white text-sm">{receipt.amount}</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> Recipient</span>
                  <span className="font-bold text-slate-200">{receipt.to}</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> Email</span>
                  <span className="font-semibold text-slate-300 truncate max-w-[180px]">{receipt.email}</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Date</span>
                  <span className="font-bold text-slate-200">{receipt.date}</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Ref Number</span>
                  <span className="font-mono text-[10px] font-bold text-slate-400 bg-white/[0.02] border border-white/5 px-2 py-0.5 rounded-md">{receipt.refNo}</span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-center gap-2 p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-[10px] font-bold text-emerald-400/90 uppercase tracking-wide">
                <CheckCircle className="h-4 w-4" />
                <span>Legit Transaction Record</span>
              </div>
            </div>
          ) : (
            <div className="text-center mt-4">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 shadow-lg shadow-rose-500/5">
                <AlertCircle className="h-9 w-9 drop-shadow-[0_0_8px_rgba(244,63,94,0.4)]" />
              </div>
              
              <h1 className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-xl font-extrabold tracking-wider text-transparent">
                VERIFICATION FAILED
              </h1>
              <p className="mt-1 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Audit Hash Not Recognized</p>

              <div className="mt-6 p-4 rounded-xl bg-rose-500/5 border border-rose-500/10 text-xs text-rose-400 leading-5">
                {error || 'This receipt hash could not be verified in the MongoDB digital ledger.'}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
