'use client';

import React from 'react';
import { TrendingUp, MousePointerClick, AlertTriangle, Building2, Bell, Ban, ArrowRight, MessageSquare, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  return (
    <div className="p-8 lg:p-10 animate-fade-in-up space-y-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-charcoal dark:text-white tracking-tight">Executive Dashboard</h1>
        <p className="text-sm text-slate-500 font-medium mt-1">Real-time mall operations and financial intelligence.</p>
      </div>

      {/* ZONE 1: Executive KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* Total Monthly Revenue */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 p-6 rounded-[2rem] shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-slate-500 font-bold text-[10px] uppercase tracking-widest leading-none">Total Monthly Revenue</h3>
            <span className="flex items-center gap-1 text-[10px] font-bold text-green-500 bg-green-50 dark:bg-green-900/30 px-2 py-0.5 rounded-full"><TrendingUp size={12}/> +12%</span>
          </div>
          <p className="text-3xl lg:text-4xl font-black text-charcoal dark:text-white">₱520,000<span className="text-xl text-slate-300">.00</span></p>
          <div className="absolute bottom-0 left-0 w-full h-12 opacity-20 group-hover:opacity-40 transition-opacity">
            <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="w-full h-full text-primary fill-current">
              <path d="M0,20 L0,10 L10,15 L20,8 L30,12 L40,5 L50,15 L60,8 L70,12 L80,2 L90,10 L100,5 L100,20 Z" />
            </svg>
          </div>
        </div>

        {/* Occupancy Snapshot */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 p-6 rounded-[2rem] shadow-sm flex items-center justify-between">
          <div>
            <h3 className="text-slate-500 font-bold text-[10px] uppercase tracking-widest mb-4 leading-none">Occupancy Snapshot</h3>
            <div className="flex items-end gap-2">
              <p className="text-3xl lg:text-4xl font-black text-charcoal dark:text-white leading-none">85</p>
              <span className="text-sm font-bold text-slate-400 mb-1">/ 100 Slots</span>
            </div>
          </div>
          <div className="relative w-16 h-16">
            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 36 36">
              <path className="text-slate-100 dark:text-zinc-800" strokeWidth="4" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="text-primary" strokeDasharray="85, 100" strokeWidth="4" stroke="currentColor" fill="none" strokeLinecap="round" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-charcoal dark:text-white">85%</div>
          </div>
        </div>

        {/* Ad Engagement */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 p-6 rounded-[2rem] shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-slate-500 font-bold text-[10px] uppercase tracking-widest leading-none">Ad Engagement</h3>
            <div className="w-6 h-6 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-500 flex items-center justify-center">
              <MousePointerClick size={14} />
            </div>
          </div>
          <p className="text-3xl lg:text-4xl font-black text-charcoal dark:text-white">12,450</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Total Views & Clicks</p>
        </div>

        {/* Critical Alerts */}
        <div className="bg-primary p-6 rounded-[2rem] shadow-lg shadow-primary/20 text-white relative overflow-hidden group hover:scale-[1.02] transition-transform cursor-pointer">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <h3 className="text-white/80 font-bold text-[10px] uppercase tracking-widest leading-none">Critical Alerts</h3>
            <div className="relative">
              <span className="absolute -inset-1 bg-white/40 rounded-full blur animate-ping"></span>
              <AlertTriangle size={18} className="relative text-white" />
            </div>
          </div>
          <p className="text-3xl lg:text-4xl font-black text-white relative z-10">4<span className="text-xl font-bold opacity-80"> Actions</span></p>
          <p className="text-[10px] font-bold text-white/80 uppercase tracking-widest mt-1 relative z-10">Expiring Contracts Soon</p>
        </div>
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ZONE 2: Interactive Floor Plan */}
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 rounded-[2rem] shadow-sm flex flex-col overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-white/5 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-bold text-charcoal dark:text-white flex items-center gap-2"><Building2 size={18} className="text-slate-400" /> Interactive Floor Plan</h2>
            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest">
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-green-500"></div> Available</span>
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-amber-500"></div> Pending</span>
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-primary"></div> Occupied</span>
            </div>
          </div>
          <div className="flex-1 p-6 bg-slate-50 dark:bg-black/20 flex flex-col justify-center gap-3">
             {/* Mock floor grid */}
             <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
               {[
                 { id: 'L1-01', status: 'occupied', label: 'Coffee Culture' },
                 { id: 'L1-02', status: 'available', price: '₱15k' },
                 { id: 'L1-03', status: 'occupied', label: 'Gadget Sphere' },
                 { id: 'L1-04', status: 'available', price: '₱12k' },
                 { id: 'L1-05', status: 'pending', label: 'Under Review' },
                 { id: 'L1-06', status: 'occupied', label: 'Prism Fitness' },
                 { id: 'L1-07', status: 'occupied', label: 'Velvet & Vine' },
                 { id: 'L1-08', status: 'available', price: '₱18k' },
                 { id: 'L1-09', status: 'pending', label: 'Under Review' },
                 { id: 'L1-10', status: 'occupied', label: 'Urban Threads' },
               ].map((slot) => (
                 <Link 
                   href="/admindashboard/tenant-monitoring" 
                   key={slot.id} 
                   className={`relative group aspect-[4/3] sm:aspect-square rounded-2xl border-2 flex flex-col items-center justify-center p-2 text-center transition-all hover:scale-[1.03] shadow-sm ${
                     slot.status === 'occupied' ? 'bg-primary/5 dark:bg-primary/20 border-primary text-primary' :
                     slot.status === 'available' ? 'bg-green-50 dark:bg-green-900/20 border-green-500 text-green-600' :
                     'bg-amber-50 dark:bg-amber-900/20 border-amber-500 text-amber-600'
                   }`}
                 >
                   <MapPin size={16} className={`mb-1 ${slot.status === 'occupied' ? 'text-primary' : slot.status === 'available' ? 'text-green-500' : 'text-amber-500'}`} />
                   <span className="font-black text-xs">{slot.id}</span>
                   {slot.price && <span className="text-[9px] font-bold mt-0.5 opacity-80">{slot.price}</span>}
                   {slot.status === 'occupied' && (
                     <div className="absolute inset-0 bg-primary/95 text-white rounded-xl opacity-0 group-hover:opacity-100 flex items-center justify-center p-2 text-[10px] font-bold transition-opacity backdrop-blur-sm z-10 leading-tight shadow-xl shadow-primary/30">
                       {slot.label}
                     </div>
                   )}
                 </Link>
               ))}
             </div>
          </div>
        </div>

        {/* ZONE 3: Messenger & Security Feed */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 rounded-[2rem] shadow-sm flex flex-col overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
            <h2 className="font-bold text-charcoal dark:text-white flex items-center gap-2"><Bell size={18} className="text-slate-400" /> Live Feed</h2>
            <Link href="/admindashboard/messenger-hub" className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">View All</Link>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            
            {/* Active Inquiry */}
            <div className="p-4 border-b border-slate-50 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group cursor-pointer">
              <div className="flex items-start justify-between mb-1.5">
                <span className="text-[9px] font-bold text-blue-500 uppercase tracking-widest bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-full">Booking Inquiry</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase">2m ago</span>
              </div>
              <p className="text-sm font-bold text-charcoal dark:text-white leading-tight mb-1">Interested in Event Center (GF-A12)</p>
              <p className="text-xs text-slate-500 font-medium truncate mb-3">Sarah J: "Can I book this for Dec 5th?"</p>
              <Link href="/admindashboard/messenger-hub" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-zinc-800 text-xs font-bold text-slate-600 dark:text-slate-300 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                <MessageSquare size={12} /> Reply
              </Link>
            </div>

             {/* Blacklist Alert */}
             <div className="p-4 border-b border-slate-50 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group cursor-pointer">
              <div className="flex items-start justify-between mb-1.5">
                <span className="text-[9px] font-bold text-primary uppercase tracking-widest bg-red-50 dark:bg-red-900/30 px-2 py-0.5 rounded-full flex items-center gap-1"><Ban size={10}/> Blacklist Alert</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase">1h ago</span>
              </div>
              <p className="text-sm font-bold text-charcoal dark:text-white leading-tight mb-1">User: Spammer99 blocked</p>
              <p className="text-xs text-slate-500 font-medium truncate">Reason: Repeated Feedback Spamming</p>
            </div>

            {/* Support Ticket */}
            <div className="p-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group cursor-pointer">
              <div className="flex items-start justify-between mb-1.5">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest bg-slate-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full">Support Ticket</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase">3h ago</span>
              </div>
              <p className="text-sm font-bold text-charcoal dark:text-white leading-tight mb-1">Utility Issue at L2-205</p>
              <p className="text-xs text-slate-500 font-medium truncate mb-3">Coffee Culture: "Water pressure dropping."</p>
              <Link href="/admindashboard/messenger-hub" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-zinc-800 text-xs font-bold text-slate-600 dark:text-slate-300 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                <MessageSquare size={12} /> Reply
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* ZONE 4: Revenue & Contract Intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Collection Ledger */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 p-6 rounded-[2rem] shadow-sm flex flex-col">
          <div className="mb-6">
            <h2 className="font-bold text-charcoal dark:text-white tracking-tight">Collection Ledger</h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Monthly Rent Status</p>
          </div>
          <div className="flex-1 flex items-center justify-center relative min-h-[200px] my-4">
            {/* Simple CSS donut chart mock */}
            <div className="w-48 h-48 rounded-full border-[20px] border-primary relative flex items-center justify-center shadow-inner" style={{ borderRightColor: '#22c55e', borderBottomColor: '#22c55e', borderLeftColor: '#22c55e', transform: 'rotate(-45deg)' }}>
              <div className="transform rotate-45 text-center">
                <p className="text-3xl font-black text-charcoal dark:text-white">82%</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Paid On Time</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-white dark:border-black shadow-sm"></div>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Paid</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-primary border-2 border-white dark:border-black shadow-sm"></div>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Overdue</span>
            </div>
          </div>
        </div>

        {/* Contract Countdown */}
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 rounded-[2rem] shadow-sm flex flex-col overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-charcoal dark:text-white tracking-tight">Contract Countdown</h2>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Top 5 Expiring Licenses</p>
            </div>
            <Link href="/admindashboard/tenant-monitoring" className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-slate-50 dark:bg-zinc-800 text-xs font-bold text-charcoal dark:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-700 transition-colors border border-slate-200 dark:border-white/10">
              Go to Ledger <ArrowRight size={14} />
            </Link>
          </div>
          <div className="flex-1 p-2 overflow-x-auto">
             <table className="w-full text-left border-collapse min-w-[500px]">
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {[
                  { name: 'Coffee Culture', unit: 'L2-205', end: 'Dec 01, 2023', days: 12, urgent: true },
                  { name: 'Pure Beauty', unit: 'L4-112', end: 'Dec 15, 2023', days: 26, urgent: true },
                  { name: 'Gadget Sphere', unit: 'L3-301', end: 'Feb 1, 2024', days: 73, urgent: false },
                  { name: 'Sports Hub', unit: 'L1-22A', end: 'Mar 10, 2024', days: 111, urgent: false },
                  { name: 'Artisan Bakery', unit: 'L2-215', end: 'Apr 05, 2024', days: 137, urgent: false },
                ].map((c) => (
                  <tr key={c.name} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4">
                      <p className="font-bold text-charcoal dark:text-white text-sm flex items-center gap-2">
                         {c.name} 
                         {c.urgent && <span className="w-2 h-2 rounded-full bg-primary animate-pulse hidden sm:block"></span>}
                      </p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{c.unit}</p>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-500">Ends: {c.end}</td>
                    <td className="px-6 py-4 text-right">
                      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest border transition-transform group-hover:scale-[1.02] ${
                        c.urgent ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 border-amber-200 dark:border-amber-900/50' : 'bg-slate-50 dark:bg-zinc-800 text-slate-500 border-slate-200 dark:border-white/10'
                      }`}>
                         {c.days} Days Left
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
