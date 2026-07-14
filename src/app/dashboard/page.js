'use client';

import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  DollarSign, 
  Activity, 
  Users, 
  ArrowUpRight,
  TrendingUp
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

export default function Overview() {
  const [stats, setStats] = useState({
    totalReceipts: 0,
    todaysReceipts: 0,
    monthlyReceipts: 0,
    totalVolume: 0
  });
  const [logs, setLogs] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch receipts
        const resReceipts = await fetch('/api/receipts');
        const receipts = await resReceipts.json();

        // Fetch audit logs
        const resLogs = await fetch('/api/audit');
        const auditLogs = await resLogs.json();

        // Calculate statistics
        const total = receipts.length;
        const totalAmount = receipts.reduce((acc, r) => {
          const num = parseFloat(r.amount.replace(/[^0-9.]/g, '')) || 0;
          return acc + num;
        }, 0);

        // Filter today's receipts
        const today = new Date().toDateString();
        const todays = receipts.filter(r => new Date(r.date).toDateString() === today).length;

        // Group receipts for chart (last 7 days)
        const daysMap = {};
        for (let i = 6; i >= 0; i--) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          daysMap[dateStr] = 0;
        }

        receipts.forEach(r => {
          const dateStr = new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          if (daysMap[dateStr] !== undefined) {
            daysMap[dateStr] += 1;
          }
        });

        const chartFormatted = Object.entries(daysMap).map(([date, count]) => ({
          date,
          receipts: count
        }));

        setStats({
          totalReceipts: total,
          todaysReceipts: todays,
          monthlyReceipts: total, // For demo, map to total
          totalVolume: `$${totalAmount.toFixed(2)}`
        });

        setLogs(auditLogs.slice(0, 5));
        setChartData(chartFormatted);
      } catch (err) {
        console.error('Error fetching dashboard stats', err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  const cards = [
    { name: 'Total Receipts', value: stats.totalReceipts, change: '+12%', icon: FileText, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
    { name: 'Today\'s Receipts', value: stats.todaysReceipts, change: 'Just updated', icon: Activity, color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
    { name: 'Total Billing Volume', value: stats.totalVolume, change: '+8%', icon: DollarSign, color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
    { name: 'Active Users', value: 1, change: '1 Admin', icon: Users, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
  ];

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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">Dashboard Overview</h1>
          <p className="text-slate-400 text-sm mt-1">Real-time SaaS analytics and receipt status.</p>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.name} className="glass-card rounded-2xl p-6 transition duration-300 hover:translate-y-[-2px] hover:border-white/15">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{card.name}</span>
                <div className={`h-9 w-9 rounded-xl border flex items-center justify-center ${card.color}`}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
              </div>
              <h2 className="text-3xl font-extrabold text-white">{card.value}</h2>
              <div className="flex items-center gap-1.5 mt-2 text-[10px] font-bold text-slate-500">
                <span className="text-emerald-400 flex items-center"><ArrowUpRight className="h-3 w-3" /> {card.change}</span>
                <span>from last week</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Receipts Generated Area Chart */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold text-slate-200">Receipts Generated This Month</h3>
              <p className="text-xs text-slate-500 mt-0.5">Daily ticket count overview.</p>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/25">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Upward Trend</span>
            </div>
          </div>
          
          <div className="h-72 w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorReceipts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', fontSize: '12px', color: '#f8fafc' }}
                  labelStyle={{ color: '#94a3b8', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="receipts" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorReceipts)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="glass-card rounded-2xl p-6 flex flex-col">
          <div className="mb-6">
            <h3 className="text-sm font-bold text-slate-200">Activity Timeline</h3>
            <p className="text-xs text-slate-500 mt-0.5">Real-time audit log feeds.</p>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto no-scrollbar">
            {logs.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-slate-500">
                No recent activity.
              </div>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="flex gap-3 text-xs leading-5 border-l border-white/5 pl-4 relative">
                  {/* Circle indicator */}
                  <span className="absolute left-[-4.5px] top-1.5 h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                  <div className="flex-1">
                    <span className="font-bold text-slate-300">{log.user}</span>
                    <p className="text-slate-400 mt-0.5">{log.action}</p>
                    <span className="text-[10px] text-slate-500 mt-1 block">
                      {new Date(log.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
