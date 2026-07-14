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
        const resReceipts = await fetch('/api/receipts');
        const receipts = await resReceipts.json();

        const resLogs = await fetch('/api/audit');
        const auditLogs = await resLogs.json();

        const total = receipts.length;
        const totalAmount = receipts.reduce((acc, r) => {
          const num = parseFloat(r.amount.replace(/[^0-9.]/g, '')) || 0;
          return acc + num;
        }, 0);

        const today = new Date().toDateString();
        const todays = receipts.filter(r => new Date(r.date).toDateString() === today).length;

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
          monthlyReceipts: total,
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
    { name: 'Total Receipts', value: stats.totalReceipts, change: '+12%', icon: FileText, color: 'rgba(196,151,59,0.1)', textColor: '#C4973B', border: 'rgba(196,151,59,0.25)' },
    { name: 'Today\'s Receipts', value: stats.todaysReceipts, change: 'Just updated', icon: Activity, color: 'rgba(212,169,78,0.1)', textColor: '#D4A94E', border: 'rgba(212,169,78,0.25)' },
    { name: 'Total Billing Volume', value: stats.totalVolume, change: '+8%', icon: DollarSign, color: 'rgba(166,124,48,0.1)', textColor: '#A67C30', border: 'rgba(166,124,48,0.25)' },
    { name: 'Active Users', value: 1, change: '1 Admin', icon: Users, color: 'rgba(196,151,59,0.1)', textColor: '#C4973B', border: 'rgba(196,151,59,0.25)' },
  ];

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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl font-outfit" style={{ color: '#1A1714' }}>Dashboard Overview</h1>
          <p className="text-sm mt-1" style={{ color: '#9C9590' }}>Real-time SaaS analytics and receipt status.</p>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.name} className="rounded-2xl p-6 transition duration-300 cursor-pointer" style={{ background: 'white', border: '1px solid #E8E0D6', boxShadow: '0 4px 16px rgba(26,23,20,0.04)' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(26,23,20,0.08)'; e.currentTarget.style.borderColor = '#C4973B'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(26,23,20,0.04)'; e.currentTarget.style.borderColor = '#E8E0D6'; }}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#6B6560' }}>{card.name}</span>
                <div className={`h-9 w-9 rounded-xl border flex items-center justify-center`} style={{ background: card.color, borderColor: card.border, color: card.textColor }}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
              </div>
              <h2 className="text-3xl font-extrabold" style={{ color: '#1A1714' }}>{card.value}</h2>
              <div className="flex items-center gap-1.5 mt-2 text-[10px] font-bold" style={{ color: '#9C9590' }}>
                <span className="flex items-center" style={{ color: '#C4973B' }}><ArrowUpRight className="h-3 w-3" /> {card.change}</span>
                <span>from last week</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Receipts Generated Area Chart */}
        <div className="lg:col-span-2 rounded-2xl p-6 flex flex-col" style={{ background: 'white', border: '1px solid #E8E0D6', boxShadow: '0 4px 16px rgba(26,23,20,0.04)' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold font-outfit" style={{ color: '#1A1714' }}>Receipts Generated This Month</h3>
              <p className="text-xs mt-0.5" style={{ color: '#9C9590' }}>Daily ticket count overview.</p>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg border" style={{ color: '#C4973B', background: 'rgba(196,151,59,0.08)', borderColor: 'rgba(196,151,59,0.2)' }}>
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Upward Trend</span>
            </div>
          </div>
          
          <div className="h-72 w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorReceipts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C4973B" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#C4973B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="date" stroke="#9C9590" fontSize={10} tickLine={false} />
                <YAxis stroke="#9C9590" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ background: '#FFFFFF', border: '1px solid #E8E0D6', borderRadius: '12px', fontSize: '12px', color: '#1A1714', boxShadow: '0 4px 20px rgba(26,23,20,0.08)' }}
                  labelStyle={{ color: '#6B6560', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="receipts" stroke="#C4973B" strokeWidth={2} fillOpacity={1} fill="url(#colorReceipts)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="rounded-2xl p-6 flex flex-col" style={{ background: 'white', border: '1px solid #E8E0D6', boxShadow: '0 4px 16px rgba(26,23,20,0.04)' }}>
          <div className="mb-6">
            <h3 className="text-sm font-bold font-outfit" style={{ color: '#1A1714' }}>Activity Timeline</h3>
            <p className="text-xs mt-0.5" style={{ color: '#9C9590' }}>Real-time audit log feeds.</p>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto no-scrollbar">
            {logs.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs" style={{ color: '#9C9590' }}>
                No recent activity.
              </div>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="flex gap-3 text-xs leading-5 border-l pl-4 relative" style={{ borderColor: '#E8E0D6' }}>
                  {/* Circle indicator */}
                  <span className="absolute left-[-4.5px] top-1.5 h-2 w-2 rounded-full" style={{ background: '#C4973B', boxShadow: '0 0 8px rgba(196,151,59,0.4)' }}></span>
                  <div className="flex-1">
                    <span className="font-bold" style={{ color: '#1A1714' }}>{log.user}</span>
                    <p className="mt-0.5" style={{ color: '#6B6560' }}>{log.action}</p>
                    <span className="text-[10px] mt-1 block" style={{ color: '#9C9590' }}>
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
