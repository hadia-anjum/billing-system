'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  Trash2, 
  Edit3, 
  Copy, 
  Eye, 
  Filter, 
  Calendar,
  DollarSign
} from 'lucide-react';

export default function History() {
  const router = useRouter();
  const [receipts, setReceipts] = useState([]);
  const [filteredReceipts, setFilteredReceipts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const sessionUser = localStorage.getItem('user');
    if (sessionUser) {
      setUser(JSON.parse(sessionUser));
    }
    fetchReceipts();
  }, []);

  const fetchReceipts = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/receipts');
      if (res.ok) {
        const data = await res.json();
        setReceipts(data);
        setFilteredReceipts(data);
      }
    } catch (e) {
      console.error('Failed to fetch receipts', e);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Search & Filter
  useEffect(() => {
    let result = [...receipts];

    // Search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(r => 
        r.id.toLowerCase().includes(term) ||
        r.name.toLowerCase().includes(term) ||
        r.amount.toLowerCase().includes(term) ||
        r.refNo.toLowerCase().includes(term) ||
        r.to.toLowerCase().includes(term)
      );
    }

    // Date filter
    if (dateFilter !== 'all') {
      const now = new Date();
      const today = new Date().toDateString();
      
      if (dateFilter === 'today') {
        result = result.filter(r => new Date(r.date).toDateString() === today);
      } else if (dateFilter === 'week') {
        const diff = now.getDate() - now.getDay();
        const startOfWeek = new Date(now.setDate(diff));
        startOfWeek.setHours(0, 0, 0, 0);
        result = result.filter(r => new Date(r.date) >= startOfWeek);
      } else if (dateFilter === 'month') {
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        result = result.filter(r => new Date(r.date) >= startOfMonth);
      }
    }

    setFilteredReceipts(result);
  }, [searchTerm, dateFilter, receipts]);

  // Handle Delete
  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this receipt?')) return;
    try {
      const res = await fetch(`/api/receipts/${id}?user=${user?.username || 'admin'}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        fetchReceipts();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Handle Duplicate
  const handleDuplicate = async (receipt) => {
    try {
      const newId = 'WD-2026-' + Math.floor(10000 + Math.random() * 90000);
      const payload = {
        ...receipt,
        id: newId,
        user: user?.username || 'admin',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };

      const res = await fetch('/api/receipts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        fetchReceipts();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Handle Export to CSV
  const handleExportCSV = () => {
    if (filteredReceipts.length === 0) return;
    const headers = ['Receipt ID', 'Name', 'Amount', 'Date', 'Status', 'Ref No', 'Recipient', 'Email'];
    const rows = filteredReceipts.map(r => [
      r.id,
      r.name,
      r.amount,
      r.date,
      r.status,
      r.refNo,
      r.to,
      r.email
    ]);

    const csvContent = [headers.join(','), ...rows.map(row => row.map(v => `"${v}"`).join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `receipts_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
        <h1 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl font-outfit">Receipt History</h1>
        <p className="text-slate-400 text-sm mt-1">Manage and audit all previously generated billing receipts.</p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by ID, name, reference, recipient..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-2xl border border-white/5 bg-slate-900/60 pl-11 pr-4 py-3.5 text-xs text-white outline-none focus:border-emerald-500/50 placeholder:text-slate-500"
          />
        </div>
        
        <div className="flex gap-2">
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="rounded-2xl border border-white/5 bg-slate-900/60 px-4 py-3.5 text-xs text-white outline-none focus:border-emerald-500/50 cursor-pointer"
          >
            <option value="all">All Dates</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 px-5 py-3.5 text-xs font-bold text-emerald-400 transition cursor-pointer whitespace-nowrap"
          >
            Export CSV
          </button>
        </div>
      </div>

      {/* History Table */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.01]">
                <th className="px-6 py-4.5 text-xs font-bold text-slate-400 uppercase tracking-wider">Receipt ID</th>
                <th className="px-6 py-4.5 text-xs font-bold text-slate-400 uppercase tracking-wider">Recipient</th>
                <th className="px-6 py-4.5 text-xs font-bold text-slate-400 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4.5 text-xs font-bold text-slate-400 uppercase tracking-wider">Transfer Date</th>
                <th className="px-6 py-4.5 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4.5 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredReceipts.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-xs text-slate-500">
                    No receipt history found.
                  </td>
                </tr>
              ) : (
                filteredReceipts.map((r) => (
                  <tr key={r.id} className="hover:bg-white/[0.01] transition duration-150">
                    <td className="px-6 py-4 text-xs font-bold text-emerald-400">{r.id}</td>
                    <td className="px-6 py-4">
                      <div className="text-xs font-bold text-slate-200">{r.to}</div>
                      <div className="text-[10px] text-slate-500 truncate max-w-[150px]">{r.email}</div>
                    </td>
                    <td className="px-6 py-4 text-xs font-extrabold text-white">{r.amount}</td>
                    <td className="px-6 py-4 text-xs text-slate-300">{r.date}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        Success
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => router.push(`/dashboard/builder?edit=${r.id}`)}
                          className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-white/5 rounded-lg transition duration-200 cursor-pointer"
                          title="View & Edit"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDuplicate(r)}
                          className="p-2 text-slate-400 hover:text-amber-400 hover:bg-white/5 rounded-lg transition duration-200 cursor-pointer"
                          title="Duplicate"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(r.id)}
                          className="p-2 text-slate-400 hover:text-rose-400 hover:bg-white/5 rounded-lg transition duration-200 cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
