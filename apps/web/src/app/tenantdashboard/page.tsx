'use client';

import React from 'react';
import { Users, MousePointerClick, Star, AlertCircle, TrendingUp, Store, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/app/providers';

export default function TenantDashboard() {
  const { user } = useAuth();
  
  return (
    <div className="p-8 lg:p-10 animate-fade-in-up max-w-[1400px] mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-charcoal dark:text-white tracking-tight">Business Health</h1>
          <p className="text-sm text-slate-500 font-medium mt-1">Welcome back, {user?.name || 'Store Owner'}. Here is your real-time store performance.</p>
        </div>
        
        {/* Urgent Tasks Alert */}
        <div className="bg-primary/10 border border-primary/20 p-4 rounded-2xl flex items-start gap-3 max-w-sm">
          <AlertCircle size={20} className="text-primary shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Urgent Tasks</h4>
            <ul className="text-sm font-medium text-charcoal dark:text-white space-y-1">
              <li className="flex items-center justify-between gap-4">
                Rent Due in 3 Days
                <Link href="/tenantdashboard/lease-payments" className="text-[10px] font-bold text-primary hover:underline uppercase tracking-wider">Pay Now</Link>
              </li>
              <li className="flex items-center justify-between gap-4">
                1 New Message from Admin
                <Link href="/tenantdashboard/customer-messenger" className="text-[10px] font-bold text-primary hover:underline uppercase tracking-wider">View</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 p-6 rounded-[2rem] shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-slate-500 font-bold text-[10px] uppercase tracking-widest leading-none">Total Store Visitors</h3>
            <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-500 flex items-center justify-center">
              <Users size={16} />
            </div>
          </div>
          <div className="flex items-end gap-3 mb-2">
            <p className="text-4xl font-black text-charcoal dark:text-white">8,421</p>
            <span className="flex items-center gap-1 text-[10px] font-bold text-green-500 bg-green-50 dark:bg-green-900/30 px-2 py-0.5 rounded-full mb-1"><TrendingUp size={12}/> +14%</span>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Viewing your shop directory profile</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 p-6 rounded-[2rem] shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-slate-500 font-bold text-[10px] uppercase tracking-widest leading-none">Ad Performance</h3>
            <div className="w-8 h-8 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-500 flex items-center justify-center">
              <MousePointerClick size={16} />
            </div>
          </div>
           <div className="flex items-end gap-3 mb-2">
            <p className="text-4xl font-black text-charcoal dark:text-white">1,240</p>
            <span className="flex items-center gap-1 text-[10px] font-bold text-green-500 bg-green-50 dark:bg-green-900/30 px-2 py-0.5 rounded-full mb-1"><TrendingUp size={12}/> +5%</span>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Total Clicks on active banners</p>
        </div>

         <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 p-6 rounded-[2rem] shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-slate-500 font-bold text-[10px] uppercase tracking-widest leading-none">Average Rating</h3>
            <div className="w-8 h-8 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-500 flex items-center justify-center">
              <Star size={16} className="fill-amber-500" />
            </div>
          </div>
          <div className="flex items-end gap-3 mb-2">
            <p className="text-4xl font-black text-charcoal dark:text-white">4.8</p>
            <span className="text-sm font-bold text-slate-400 mb-1">/ 5.0</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
             <Star size={10} className="fill-amber-500 text-amber-500" />
             <Star size={10} className="fill-amber-500 text-amber-500" />
             <Star size={10} className="fill-amber-500 text-amber-500" />
             <Star size={10} className="fill-amber-500 text-amber-500" />
             <Star size={10} className="fill-slate-200 text-slate-200 dark:fill-zinc-700 dark:text-zinc-700" />
             <span className="ml-1">(124 Reviews)</span>
          </div>
        </div>

      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Digital Storefront Preview */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 rounded-[2rem] shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
            <h2 className="font-bold text-charcoal dark:text-white flex items-center gap-2"><Store size={18} className="text-slate-400" /> Storefront Preview</h2>
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-green-50 dark:bg-green-900/30 text-green-600 rounded-full text-[10px] font-bold uppercase tracking-widest">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Open Now
            </span>
          </div>
          <div className="p-6 flex-1 flex flex-col items-center justify-center bg-slate-50/50 dark:bg-black/20 text-center">
            <div className="w-24 h-24 bg-slate-200 dark:bg-zinc-800 rounded-full mb-4 flex items-center justify-center text-slate-400">
               Logo
            </div>
            <h3 className="text-xl font-black text-charcoal dark:text-white mb-2">{user?.name || 'Your Shop Name'}</h3>
            <p className="text-sm font-medium text-slate-500 max-w-md">Your shop is currently highly visible. Optimize your profile to increase conversion.</p>
            <Link href="/tenantdashboard/digital-storefront" className="mt-6 px-6 py-2.5 bg-charcoal dark:bg-white text-white dark:text-black font-bold text-xs rounded-full hover:scale-105 transition-transform shadow-lg uppercase tracking-widest">
               Edit Profile
            </Link>
          </div>
        </div>

        {/* Recent Reviews */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 rounded-[2rem] shadow-sm overflow-hidden flex flex-col">
           <div className="p-6 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
            <h2 className="font-bold text-charcoal dark:text-white flex items-center gap-2"><Star size={18} className="text-slate-400" /> Recent Feedback</h2>
            <Link href="/tenantdashboard/feedback-reviews" className="flex items-center gap-1 text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">
              View All <ChevronRight size={14} />
            </Link>
          </div>
          <div className="p-2 space-y-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 hover:bg-slate-50 dark:hover:bg-white/5 rounded-2xl transition-colors cursor-pointer border border-transparent hover:border-slate-100 dark:hover:border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-charcoal dark:text-white">Verified Customer</span>
                  <div className="flex gap-0.5 text-amber-500">
                    <Star size={12} className="fill-amber-500" />
                    <Star size={12} className="fill-amber-500" />
                    <Star size={12} className="fill-amber-500" />
                    <Star size={12} className="fill-amber-500" />
                    <Star size={12} className="fill-amber-500" />
                  </div>
                </div>
                <p className="text-sm text-slate-500 font-medium line-clamp-2">"Great store layout and friendly staff! Loved the new collection."</p>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mt-2">2 days ago</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
