'use client';

import React, { useEffect, useState } from 'react';
import { Presentation, CheckCircle, ShieldAlert, Clock, MousePointerClick, Filter, Calendar, Plus, Tag, ExternalLink, Trash2 } from 'lucide-react';
import { createMallAd, getActiveMallAds, getPendingPromos, updatePromoStatus, deletePromo } from '@/app/actions/ads';
import { useAuth } from '@/app/providers';

export default function AdScheduler() {
  const { user } = useAuth();
  const [mallAds, setMallAds] = useState<any[]>([]);
  const [pendingPromos, setPendingPromos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State for Mall Ad
  const [formData, setFormData] = useState({
    title: '',
    imageUrl: '',
    linkUrl: '/public-view',
    priority: 'MEDIUM' as 'HIGH' | 'MEDIUM' | 'LOW',
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const globalAds = await getActiveMallAds();
      const approvals = await getPendingPromos();
      setMallAds(globalAds);
      setPendingPromos(approvals);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMallAd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    const res = await createMallAd({
      ...formData,
      adminId: user.id,
      startDate: new Date(formData.startDate),
      endDate: new Date(formData.endDate)
    });

    if (res.success) {
      setIsModalOpen(false);
      fetchData();
    }
  };

  const handlePromoStatus = async (id: string, status: 'APPROVED' | 'REJECTED') => {
    const res = await updatePromoStatus(id, status);
    if (res.success) fetchData();
  };

  return (
    <div className="p-8 lg:p-10 animate-fade-in-up max-w-[1400px] mx-auto space-y-12">
      {/* ─── HEADER ─── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-charcoal dark:text-white tracking-tight">Advertisement Module</h1>
          <p className="text-sm text-slate-500 font-medium mt-1">Manage global hero banners and approve tenant shop promotions.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold text-xs uppercase tracking-widest rounded-2xl hover:bg-primary-hover shadow-xl shadow-primary/20 transition-all active:scale-95"
        >
          <Plus size={16}/> Create Mall-Wide Ad
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* ─── LEFT: MALL-WIDE HERO ADS (ADMIN TIER) ─── */}
        <div className="lg:col-span-12 space-y-6">
          <div className="flex items-center gap-2 px-1">
             <Presentation size={18} className="text-primary" />
             <h3 className="font-black text-slate-400 uppercase tracking-widest text-xs">Global Hero Carousel (Mall-Wide)</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {mallAds.map((ad) => (
              <div key={ad.id} className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 rounded-[2rem] overflow-hidden shadow-sm group hover:border-primary/50 transition-all">
                 <div className="aspect-[19/6] w-full bg-slate-100 dark:bg-zinc-800 overflow-hidden relative">
                    <img src={ad.imageUrl} alt={ad.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[9px] font-black text-white uppercase tracking-tighter">
                       Priority: {ad.priority}
                    </div>
                 </div>
                 <div className="p-6">
                    <h4 className="font-bold text-charcoal dark:text-white text-lg mb-1">{ad.title}</h4>
                    <p className="text-xs text-slate-500 font-medium mb-4">{ad.description || 'Global announcement for all mall visitors.'}</p>
                    <div className="flex items-center justify-between">
                       <span className="text-[10px] font-bold text-primary bg-primary/5 px-2 py-1 rounded-md uppercase tracking-widest">LIVE IN HERO</span>
                       <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                          <Clock size={12}/> Expires: {new Date(ad.endDate).toLocaleDateString()}
                       </div>
                    </div>
                 </div>
              </div>
            ))}
            {mallAds.length === 0 && !loading && (
              <div className="col-span-full py-12 border-2 border-dashed border-slate-200 dark:border-white/5 rounded-[2rem] text-center">
                 <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">No Mall-Wide Ads Active</p>
              </div>
            )}
          </div>
        </div>

        {/* ─── CENTRE: PENDING TENANT PROMOS ─── */}
        <div className="lg:col-span-12 space-y-6">
           <div className="flex items-center gap-2 px-1">
             <Filter size={18} className="text-amber-500" />
             <h3 className="font-black text-slate-400 uppercase tracking-widest text-xs">Tenant Promo Approval Pipeline</h3>
          </div>

          <div className="grid gap-4">
            {pendingPromos.map((promo) => (
              <div key={promo.id} className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm group">
                <div className="flex items-center gap-6 flex-1 w-full overflow-hidden">
                  <div className="w-48 h-28 rounded-[1.5rem] bg-slate-100 dark:bg-zinc-800 overflow-hidden shrink-0 border border-slate-100 dark:border-white/5">
                    <img src={promo.promoImage} alt={promo.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  
                  <div className="flex-1 space-y-3">
                    <div>
                      <h4 className="font-bold text-charcoal dark:text-white text-xl pr-4">{promo.title}</h4>
                      <p className="text-xs font-bold text-primary uppercase tracking-widest mt-1 flex items-center gap-1.5 line-clamp-1">
                        From: {promo.tenant?.name || 'Authorized Tenant'} • <Tag size={12}/> Category: {promo.category}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <div className="px-3 py-1.5 bg-slate-50 dark:bg-zinc-800 rounded-lg text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                        <Calendar size={12}/> Start: {new Date(promo.startDate).toLocaleDateString()} — {new Date(promo.endDate).toLocaleDateString()}
                      </div>
                      <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-900/30 text-amber-600 border border-amber-200 dark:border-amber-900/50 text-[10px] font-bold uppercase tracking-widest animate-pulse">
                        <Clock size={12}/> Awaiting Review
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button onClick={() => handlePromoStatus(promo.id, 'REJECTED')} className="px-8 py-3 bg-zinc-100 dark:bg-zinc-800 text-charcoal dark:text-white rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all hover:bg-red-500 hover:text-white">
                    Reject
                  </button>
                  <button onClick={() => handlePromoStatus(promo.id, 'APPROVED')} className="px-8 py-3 bg-primary text-white rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all hover:scale-105 shadow-lg shadow-primary/30">
                    Approve
                  </button>
                </div>
              </div>
            ))}
            {pendingPromos.length === 0 && !loading && (
              <div className="bg-green-50/50 dark:bg-green-950/10 border border-green-100 dark:border-green-900/30 p-10 rounded-[2rem] text-center">
                 <CheckCircle className="mx-auto text-green-500 mb-2" size={32} />
                 <h4 className="font-bold text-charcoal dark:text-white">All caught up!</h4>
                 <p className="text-xs text-slate-500 font-medium">No pending promotion requests from tenants.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ─── CREATE MODAL ─── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 overflow-hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-xl bg-zinc-900 rounded-[2.5rem] shadow-2xl border border-white/5 p-10 animate-fade-in-up">
            <h2 className="text-2xl font-black text-white mb-6 uppercase tracking-tight">Create Global Mall Ad</h2>
            <form onSubmit={handleCreateMallAd} className="space-y-6">
              <div className="space-y-4">
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Campaign Title</label>
                   <input 
                     required 
                     value={formData.title}
                     onChange={e => setFormData({ ...formData, title: e.target.value })}
                     className="w-full px-4 py-4 bg-zinc-800 rounded-2xl border-2 border-transparent focus:border-primary outline-none transition-all text-sm font-medium text-white" 
                     placeholder="e.g. Grand Holiday Sale 2026"
                   />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Banner Image URL</label>
                   <input 
                     required
                     value={formData.imageUrl}
                     onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                     className="w-full px-4 py-4 bg-zinc-800 rounded-2xl border-2 border-transparent focus:border-primary outline-none transition-all text-sm font-medium text-white" 
                     placeholder="https://..."
                   />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Start Date</label>
                       <input 
                         required
                         type="date"
                         value={formData.startDate}
                         onChange={e => setFormData({ ...formData, startDate: e.target.value })}
                         className="w-full px-4 py-4 bg-zinc-800 rounded-2xl border-2 border-transparent focus:border-primary outline-none transition-all text-sm font-medium text-white" 
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">End Date</label>
                       <input 
                         required
                         type="date"
                         value={formData.endDate}
                         onChange={e => setFormData({ ...formData, endDate: e.target.value })}
                         className="w-full px-4 py-4 bg-zinc-800 rounded-2xl border-2 border-transparent focus:border-primary outline-none transition-all text-sm font-medium text-white" 
                       />
                    </div>
                 </div>
              </div>
              <div className="flex items-center gap-4 pt-4">
                 <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest hover:text-white">Cancel</button>
                 <button type="submit" className="flex-[2] py-4 bg-primary text-white font-bold rounded-2xl text-xs uppercase tracking-widest shadow-xl shadow-primary/20 hover:bg-primary-hover">Publish Ad</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
