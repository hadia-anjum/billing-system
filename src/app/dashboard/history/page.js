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

  useEffect(() => {
    let result = [...receipts];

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
      <div className="h-full w-full flex items-center justify-center bg-[#FAF7F2]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#C4973B]/20 border-t-[#C4973B]"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 no-scrollbar" style={{ background: '#FAF7F2' }}>
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl font-outfit" style={{ color: '#1A1714' }}>Receipt History</h1>
        <p className="text-sm mt-1" style={{ color: '#9C9590' }}>Manage and audit all previously generated billing receipts.</p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 h-4 w-4" style={{ color: '#9C9590' }} />
          <input
            type="text"
            placeholder="Search by ID, name, reference, recipient..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-2xl pl-11 pr-4 py-3.5 text-xs outline-none transition duration-200"
            style={{ background: 'white', border: '1px solid #E8E0D6', color: '#1A1714' }}
            onFocus={(e) => { e.currentTarget.style.borderColor = '#C4973B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(196,151,59,0.08)'; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = '#E8E0D6'; e.currentTarget.style.boxShadow = 'none'; }}
          />
        </div>
        
        <div className="flex gap-2">
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="rounded-2xl px-4 py-3.5 text-xs outline-none cursor-pointer appearance-none pr-8 transition duration-200"
            style={{ 
              background: 'white', 
              border: '1px solid #E8E0D6', 
              color: '#1A1714',
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239C9590' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, 
              backgroundRepeat: 'no-repeat', 
              backgroundPosition: 'right 12px center'
            }}
            onFocus={(e) => { e.currentTarget.style.borderColor = '#C4973B'; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = '#E8E0D6'; }}
          >
            <option value="all">All Dates</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 rounded-2xl px-5 py-3.5 text-xs font-bold transition cursor-pointer whitespace-nowrap"
            style={{ border: '1px solid #E8E0D6', background: 'white', color: '#1A1714' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#FAF7F2'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'white'; }}
          >
            Export CSV
          </button>
        </div>
      </div>

      {/* History Table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: 'white', border: '1px solid #E8E0D6', boxShadow: '0 4px 16px rgba(26,23,20,0.04)' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr style={{ background: '#FAF7F2', borderBottom: '1px solid #E8E0D6' }}>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#6B6560' }}>Receipt ID</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#6B6560' }}>Recipient</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#6B6560' }}>Amount</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#6B6560' }}>Transfer Date</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#6B6560' }}>Status</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-right" style={{ color: '#6B6560' }}>Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ divideColor: '#E8E0D6' }}>
              {filteredReceipts.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-xs" style={{ color: '#9C9590' }}>
                    No receipt history found.
                  </td>
                </tr>
              ) : (
                filteredReceipts.map((r) => (
                  <tr key={r.id} className="transition duration-150" style={{ borderBottom: '1px solid #E8E0D6' }} onMouseEnter={(e) => e.currentTarget.style.background = '#FAF7F2'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                    <td className="px-6 py-4 text-xs font-bold" style={{ color: '#C4973B' }}>{r.id}</td>
                    <td className="px-6 py-4">
                      <div className="text-xs font-bold" style={{ color: '#1A1714' }}>{r.to}</div>
                      <div className="text-[10px] truncate max-w-[150px]" style={{ color: '#9C9590' }}>{r.email}</div>
                    </td>
                    <td className="px-6 py-4 text-xs font-extrabold" style={{ color: '#1A1714' }}>{r.amount}</td>
                    <td className="px-6 py-4 text-xs" style={{ color: '#6B6560' }}>{r.date}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold" style={{ background: 'rgba(58,138,92,0.1)', color: '#3A8A5C' }}>
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#3A8A5C' }}></span>
                        Success
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => router.push(`/dashboard/builder?edit=${r.id}`)}
                          className="p-2 rounded-lg transition duration-200 cursor-pointer"
                          style={{ color: '#6B6560' }}
                          title="View & Edit"
                          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(196,151,59,0.1)'; e.currentTarget.style.color = '#C4973B'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6B6560'; }}
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDuplicate(r)}
                          className="p-2 rounded-lg transition duration-200 cursor-pointer"
                          style={{ color: '#6B6560' }}
                          title="Duplicate"
                          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(196,151,59,0.1)'; e.currentTarget.style.color = '#C4973B'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6B6560'; }}
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(r.id)}
                          className="p-2 rounded-lg transition duration-200 cursor-pointer"
                          style={{ color: '#6B6560' }}
                          title="Delete"
                          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(199,80,80,0.1)'; e.currentTarget.style.color = '#C75050'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6B6560'; }}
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
