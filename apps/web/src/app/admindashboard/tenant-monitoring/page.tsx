'use client';

import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Store, Calendar, FileText, AlertTriangle, Zap, MessageSquare, Receipt, Edit, X, Star, TrendingUp, UserPlus, CheckCircle } from 'lucide-react';
import { RegisterTenantModal } from '@/components/admin/register-tenant-modal';

const mockTenants = [
  {
    id: 'TEN-001',
    name: 'Velvet & Vine',
    category: 'Fashion & Apparel',
    unit: 'L1-102',
    contractStart: 'Jan 1, 2023',
    contractEnd: 'Dec 31, 2025',
    status: 'Active',
    rentCost: '$4,500',
    revenueContribution: '2.5%',
    paymentStatus: 'Paid',
    metrics: {
      clicks: 1240,
      offersClaimed: 145,
      rating: 4.8,
      inquiries: 34
    },
    documents: 'Lease_Agreement_L1-102.pdf',
    violations: 0,
    utilities: { electricity: '$420', water: '$110' }
  },
  {
    id: 'TEN-002',
    name: 'Coffee Culture',
    category: 'Dining & Cafe',
    unit: 'L2-205',
    contractStart: 'Mar 15, 2021',
    contractEnd: 'Dec 01, 2023', // Near expiry
    status: 'Expiring',
    rentCost: '$3,200',
    revenueContribution: '1.8%',
    paymentStatus: 'Pending',
    metrics: {
      clicks: 890,
      offersClaimed: 210,
      rating: 4.5,
      inquiries: 12
    },
    documents: 'Lease_Agreement_L2-205.pdf',
    violations: 1,
    utilities: { electricity: '$850', water: '$340' }
  },
  {
    id: 'TEN-003',
    name: 'Gadget Sphere',
    category: 'Electronics',
    unit: 'L3-301',
    contractStart: 'Feb 1, 2022',
    contractEnd: 'Feb 1, 2024',
    status: 'Active',
    rentCost: '$6,000',
    revenueContribution: '3.4%',
    paymentStatus: 'Overdue',
    metrics: {
      clicks: 3400,
      offersClaimed: 450,
      rating: 3.9,
      inquiries: 89
    },
    documents: 'Lease_Agreement_L3-301.pdf',
    violations: 3,
    utilities: { electricity: '$1200', water: '$50' }
  },
  {
    id: 'TEN-004',
    name: 'Prism Fitness',
    category: 'Health & Wellness',
    unit: 'L4-110',
    contractStart: 'Jun 1, 2020',
    contractEnd: 'May 31, 2022',
    status: 'Terminated',
    rentCost: '$8,500',
    revenueContribution: '0%',
    paymentStatus: 'Paid',
    metrics: {
      clicks: 0,
      offersClaimed: 0,
      rating: 4.1,
      inquiries: 0
    },
    documents: 'Lease_Agreement_L4-110.pdf',
    violations: 0,
    utilities: { electricity: '$0', water: '$0' }
  }
];

export default function TenantMonitoring() {
  const [selectedTenant, setSelectedTenant] = useState<typeof mockTenants[0] | null>(null);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [toast, setToast] = useState<{ msg: string } | null>(null);

  const handleRegistrationSuccess = (shopName: string, slotId: string) => {
    setToast({ msg: `✓ ${shopName} registered. Slot ${slotId} is now Occupied.` });
    setTimeout(() => setToast(null), 5000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 border border-blue-200 dark:border-blue-800 text-[10px] font-bold uppercase tracking-widest"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>{status}</span>;
      case 'Expiring': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-600 border border-red-500 text-[10px] font-bold uppercase tracking-widest animate-pulse"><span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>{status}</span>;
      case 'Terminated': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-500 border border-slate-200 dark:border-white/10 text-[10px] font-bold uppercase tracking-widest"><span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>{status}</span>;
      default: return null;
    }
  };

  const getPaymentBadge = (status: string) => {
    switch (status) {
      case 'Paid': return <span className="px-2 py-0.5 rounded-md bg-green-500/10 text-green-600 text-[10px] font-black uppercase tracking-wider">Paid</span>;
      case 'Pending': return <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-600 text-[10px] font-black uppercase tracking-wider">Pending</span>;
      case 'Overdue': return <span className="px-2 py-0.5 rounded-md bg-red-500/10 text-primary text-[10px] font-black uppercase tracking-wider border border-red-200 dark:border-red-900/50">Overdue</span>;
      default: return null;
    }
  };

  return (
    <>
    {/* Success Toast */}
    {toast && (
      <div className="fixed top-24 right-8 z-[300] flex items-center gap-3 px-5 py-4 bg-green-500 text-white font-bold text-sm rounded-2xl shadow-2xl shadow-green-500/30 animate-fade-in-up">
        <CheckCircle size={18} />{toast.msg}
        <button onClick={() => setToast(null)} className="ml-2 opacity-70 hover:opacity-100"><X size={16}/></button>
      </div>
    )}

    <RegisterTenantModal
      isOpen={isRegisterOpen}
      onClose={() => setIsRegisterOpen(false)}
      onSuccess={handleRegistrationSuccess}
    />

    <div className="flex h-[calc(100vh-5rem)] overflow-hidden animate-fade-in-up">
      <div className={`flex-1 p-8 overflow-y-auto ${selectedTenant ? 'hidden lg:block' : 'block'}`}>
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-charcoal dark:text-white tracking-tight">Tenant Overview</h1>
            <p className="text-sm text-slate-500 font-medium mt-1">High-density professional master ledger for mall occupants.</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="relative">
               <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
               <input type="text" placeholder="Search tenants..." className="pl-9 pr-4 py-2 bg-white dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-white/10 text-sm font-medium focus:outline-none focus:border-primary shadow-sm" />
             </div>
             <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:border-slate-300 shadow-sm transition-all"><Filter size={16}/> Filter</button>
             <button
               onClick={() => setIsRegisterOpen(true)}
               className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-primary-hover shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all"
             >
               <UserPlus size={16} /> Add New Tenant
             </button>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-[2rem] border border-slate-100 dark:border-white/5 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/5">
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Store Identity</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Contract Lifecycle</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Financial Tracking</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {mockTenants.map((tenant) => (
                  <tr 
                    key={tenant.id} 
                    onClick={() => setSelectedTenant(tenant)}
                    className={`hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer ${selectedTenant?.id === tenant.id ? 'bg-primary/5 dark:bg-primary/10 border-l-4 border-primary' : 'border-l-4 border-transparent'}`}
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-slate-500">
                          <Store size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-charcoal dark:text-white flex items-center gap-2">
                            {tenant.name} {getStatusBadge(tenant.status)}
                          </p>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">{tenant.category} • {tenant.unit}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-600 dark:text-slate-300 font-medium">
                      <div className="flex items-center gap-2"><Calendar size={14} className="text-slate-400"/> {tenant.contractStart}</div>
                      <div className="flex items-center gap-2 mt-1"><Calendar size={14} className="text-slate-400"/> {tenant.contractEnd}</div>
                    </td>
                    <td className="px-6 py-5">
                       <div className="flex items-center gap-4">
                         <div>
                           <p className="text-sm font-black text-charcoal dark:text-white">{tenant.rentCost} <span className="text-[10px] font-bold text-slate-400 tracking-normal">/mo</span></p>
                           <div className="mt-1">{getPaymentBadge(tenant.paymentStatus)}</div>
                         </div>
                         <div className="w-px h-8 bg-slate-200 dark:bg-white/10"></div>
                         <div className="flex flex-col items-center">
                           <span className="text-xs font-black text-green-600">{tenant.revenueContribution}</span>
                           <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Rev Share</span>
                         </div>
                       </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-white/10 rounded-lg transition-colors text-slate-400">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Contract Inspector (Side Panel) */}
      {selectedTenant && (
        <div className="w-full lg:w-[450px] bg-white dark:bg-zinc-950 border-l border-slate-100 dark:border-white/5 flex flex-col shadow-2xl animate-fade-in-left z-20">
          <div className="h-20 border-b border-slate-100 dark:border-white/5 flex items-center justify-between px-6 shrink-0 bg-slate-50/50 dark:bg-zinc-900/50">
            <h2 className="font-black text-lg text-charcoal dark:text-white flex items-center gap-2">Contract Inspector</h2>
            <button onClick={() => setSelectedTenant(null)} className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full transition-colors text-slate-500">
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* Header Identity */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-black text-charcoal dark:text-white">{selectedTenant.name}</h3>
                <p className="text-xs font-bold uppercase tracking-widest text-primary mt-1">{selectedTenant.unit}</p>
              </div>
              {getStatusBadge(selectedTenant.status)}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-zinc-900 border border-slate-100 dark:border-white/5 rounded-2xl hover:border-primary transition-colors group">
                <FileText size={24} className="text-slate-400 group-hover:text-primary mb-2 transition-colors" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 group-hover:text-primary">Digital Lease</span>
              </button>
              <div className="flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-zinc-900 border border-slate-100 dark:border-white/5 rounded-2xl">
                <span className="text-2xl font-black text-charcoal dark:text-white">{selectedTenant.violations}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-red-500 flex items-center gap-1 mt-1"><AlertTriangle size={10}/> Violations log</span>
              </div>
            </div>

            {/* Performance Analytics */}
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 flex items-center gap-2"><TrendingUp size={14}/> Performance Analytics</h4>
              <div className="bg-slate-50 dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-white/5 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Ad Engagement</span>
                  <div className="text-right">
                    <p className="text-sm font-black text-charcoal dark:text-white">{selectedTenant.metrics.clicks} Clicks</p>
                    <p className="text-[10px] font-bold text-green-600 uppercase tracking-wider">{selectedTenant.metrics.offersClaimed} Claimed Offers</p>
                  </div>
                </div>
                <div className="h-px w-full bg-slate-200 dark:bg-white/5"></div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Sentiment Score</span>
                  <div className="flex items-center gap-1 text-sm font-black text-charcoal dark:text-white">
                    <Star size={14} className="text-amber-500 fill-amber-500" /> {selectedTenant.metrics.rating}
                  </div>
                </div>
                <div className="h-px w-full bg-slate-200 dark:bg-white/5"></div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Messenger Volume</span>
                  <span className="text-sm font-black text-charcoal dark:text-white">{selectedTenant.metrics.inquiries} Inquiries</span>
                </div>
              </div>
            </div>

            {/* Utility Tracking (Optional) */}
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 flex items-center gap-2"><Zap size={14}/> Utility Tracking</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 p-4 rounded-xl flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Water</span>
                  <span className="text-sm font-black text-charcoal dark:text-white">{selectedTenant.utilities.water}</span>
                </div>
                <div className="bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 p-4 rounded-xl flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">Power</span>
                  <span className="text-sm font-black text-charcoal dark:text-white">{selectedTenant.utilities.electricity}</span>
                </div>
              </div>
            </div>
            
          </div>

          {/* Action Buttons */}
          <div className="p-6 border-t border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-zinc-900 shrink-0 space-y-3">
             <button className="w-full py-3 bg-charcoal dark:bg-white text-white dark:text-black font-bold text-xs uppercase tracking-widest rounded-xl hover:scale-[1.02] transition-transform shadow-lg flex items-center justify-center gap-2">
               <MessageSquare size={16} /> Message Tenant
             </button>
             <div className="grid grid-cols-2 gap-3">
               <button className="py-2.5 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 font-bold text-[10px] uppercase tracking-widest rounded-xl hover:bg-slate-50 dark:hover:bg-zinc-700 transition-colors flex items-center justify-center gap-2">
                 <Receipt size={14} /> Invoice
               </button>
               <button className="py-2.5 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 font-bold text-[10px] uppercase tracking-widest rounded-xl hover:bg-slate-50 dark:hover:bg-zinc-700 transition-colors flex items-center justify-center gap-2">
                 <Edit size={14} /> Edit Lease
               </button>
             </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
