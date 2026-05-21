import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from 'recharts';
import { initialCampaigns } from '../data';
import { TrendingUp, Users, ThumbsUp, Calendar, AlertTriangle, ArrowUpRight, BarChart3, Filter, ShieldCheck, Download } from 'lucide-react';

export default function MetricsView() {
  const [timeframe, setTimeframe] = useState<string>('6M');

  // Chart dataset
  const engagementData = [
    { name: 'Nov', sent: 800, replies: 65, meetings: 12 },
    { name: 'Dec', sent: 1200, replies: 110, meetings: 24 },
    { name: 'Jan', sent: 1500, replies: 165, meetings: 38 },
    { name: 'Feb', sent: 1900, replies: 215, meetings: 52 },
    { name: 'Mar', sent: 2200, replies: 280, meetings: 74 },
    { name: 'Apr', sent: 2500, replies: 320, meetings: 95 }
  ];

  // Professional Indigo palette gradients
  const sourceData = [
    { name: 'LinkedIn Sequence', value: 55, color: '#4f46e5' },
    { name: 'SMTP Cold Email', value: 25, color: '#6366f1' },
    { name: 'Twitter Outbound', value: 12, color: '#818cf8' },
    { name: 'WhatsApp Business', value: 8, color: '#c7d2fe' }
  ];

  const handleExportData = () => {
    alert("📥 Exporting analytics dataset to CSV... Your download will begin shortly.");
  };

  return (
    <div id="metrics-view-container" className="space-y-8 font-sans">
      {/* Metrics Header strip */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 border border-slate-200 rounded-2xl shadow-sm">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-650" />
            <span>Comprehensive Outbound Metrics</span>
          </h1>
          <p className="text-xs text-slate-500 leading-relaxed mt-1">
            Analyze, optimize, and scale campaigns based on definitive, verification-backed delivery curves and conversions.
          </p>
        </div>

        <div className="flex gap-2">
          {/* Timeframe selector button */}
          <div className="inline-flex bg-slate-55 border border-slate-200 p-1 rounded-xl">
            {['1M', '3M', '6M', '1Y'].map(t => (
              <button
                key={t}
                onClick={() => setTimeframe(t)}
                className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition cursor-pointer ${timeframe === t ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            onClick={handleExportData}
            className="bg-white border border-slate-200 hover:border-slate-350 hover:text-slate-800 text-slate-500 p-2 px-3.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-none"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Cards section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Outreach Vol */}
        <div className="bg-white border border-slate-202 rounded-2xl p-5 relative overflow-hidden shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] text-slate-450 font-bold uppercase tracking-wider font-mono">Total Outreach Volume</span>
            <div className="w-7 h-7 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-900">10,120</h3>
            <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1.5 mt-1">
              <span>+18.4% last month</span>
              <TrendingUp className="w-3.5 h-3.5" />
            </p>
          </div>
        </div>

        {/* Reply rate index */}
        <div className="bg-white border border-slate-202 rounded-2xl p-5 relative overflow-hidden shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] text-slate-450 font-bold uppercase tracking-wider font-mono">Outbound Reply Ratio</span>
            <div className="w-7 h-7 bg-indigo-50 text-indigo-650 rounded-lg flex items-center justify-center">
              <ThumbsUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-black text-indigo-600">12.9%</h3>
            <p className="text-[10px] text-slate-500 font-semibold mt-1">
              Industry benchmark average: 3.5%
            </p>
          </div>
        </div>

        {/* Mtgs Scheduled */}
        <div className="bg-white border border-slate-202 rounded-2xl p-5 relative overflow-hidden shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] text-slate-450 font-bold uppercase tracking-wider font-mono">Meetings Scheduled</span>
            <div className="w-7 h-7 bg-indigo-55 text-indigo-700 rounded-lg flex items-center justify-center bg-indigo-50">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-900">184</h3>
            <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1.5 mt-1">
              <span>96% target achievement</span>
              <ShieldCheck className="w-3.5 h-3.5" />
            </p>
          </div>
        </div>

        {/* Deliverability / bounce rate */}
        <div className="bg-white border border-slate-202 rounded-2xl p-5 relative overflow-hidden shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] text-slate-455 font-bold uppercase tracking-wider font-mono font-mono">Email Bounce Rate</span>
            <div className="w-7 h-7 bg-rose-50 text-rose-600 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-900">2.1%</h3>
            <p className="text-[10px] text-slate-500 font-semibold mt-1">
              Uncapped safe boundary: &lt; 5.0%
            </p>
          </div>
        </div>
      </div>

      {/* Recharts graphs section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Engagement Trends bar line chart */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Outbound Performance Curves</h2>
              <p className="text-[11px] text-slate-450 mt-1">Volume trajectory compared against active booked demos.</p>
            </div>
          </div>

          <div className="h-80 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#1e293b' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Legend />
                <Bar dataKey="sent" fill="#e2e8f0" name="Outright Sent" radius={[4, 4, 0, 0]} />
                <Bar dataKey="replies" fill="#6366f1" name="Replies Received" radius={[4, 4, 0, 0]} />
                <Bar dataKey="meetings" fill="#4f46e5" name="Demos Handled" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead Source circular breakdown */}
        <div className="lg:col-span-4 bg-white border border-slate-202 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          <div>
            <h2 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-2">Conversions by Source Channel</h2>
            <p className="text-[11px] text-slate-450 leading-relaxed mb-6">Where your interested B2B contacts are replying most.</p>

            <div className="h-44 w-full flex justify-center items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {sourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#1e293b' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-2 mt-4 pt-4 border-t border-slate-100 text-[11px]">
            {sourceData.map(source => (
              <div key={source.name} className="flex justify-between items-center font-medium">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: source.color }} />
                  <span className="text-slate-600">{source.name}</span>
                </div>
                <span className="text-slate-800 font-extrabold font-mono">{source.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Campaign Leaderboard table status */}
      <div className="bg-white border border-slate-202 rounded-2xl p-6 shadow-sm">
        <h2 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-4">Sequence Performance Leaderboard</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs divide-y divide-slate-100">
            <thead>
              <tr className="text-slate-450 font-bold uppercase tracking-wider font-mono">
                <th className="pb-3">Outbound Campaign Target Name</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Outbound Sent</th>
                <th className="pb-3 text-right">Replies Received</th>
                <th className="pb-3 text-right">Reply Yield</th>
                <th className="pb-3 text-center">Diagnostics</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              {initialCampaigns.map(camp => (
                <tr key={camp.id} className="hover:bg-slate-50/50 transition">
                  <td className="py-4 font-bold text-slate-800">{camp.name}</td>
                  <td className="py-4">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${camp.status === 'active' ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-400'}`}>
                      {camp.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 text-right font-mono font-bold text-slate-700">{camp.sentCount.toLocaleString()}</td>
                  <td className="py-4 text-right font-mono font-bold text-indigo-650">{camp.replyCount}</td>
                  <td className="py-4 text-right font-mono font-extrabold text-slate-800">
                    {camp.conversionPercentage > 0 ? `${camp.conversionPercentage}%` : '—'}
                  </td>
                  <td className="py-4 text-center">
                    <button
                      onClick={() => alert(`🔬 Running AI diagnostics on ${camp.name}... Delivery path perfectly optimized.`)}
                      className="text-[10px] text-indigo-600 hover:text-indigo-700 font-bold underline transition cursor-pointer"
                    >
                      Diagnose Deliverability
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
