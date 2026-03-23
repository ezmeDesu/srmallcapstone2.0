'use client';

import React, { useState, useEffect } from 'react';
import { Presentation, UploadCloud, Calendar, Clock, CheckCircle, ShieldAlert, MousePointerClick, Loader2, Tag, Trash2 } from 'lucide-react';
import { useAuth } from '@/app/providers';
import { createTenantPromo, getPromosByTenant, deletePromo } from '@/app/actions/ads';

export default function AdPromoManager() {
  const { user } = useAuth();
  const [promos, setPromos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Fashion');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [promoImage, setPromoImage] = useState(''); 
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user?.id) fetchPromos();
  }, [user?.id]);

  const fetchPromos = async () => {
    if (!user?.id) return;
    try {
      const data = await getPromosByTenant(user.id);
      setPromos(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPromoImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id || !title || !startDate || !endDate || !promoImage) return;
    
    setIsSubmitting(true);
    try {
      await createTenantPromo({
        tenantId: user.id,
        title,
        category,
        promoImage,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
      });
      // Reset form
      setTitle('');
      setStartDate('');
      setEndDate('');
      setPromoImage('');
      fetchPromos();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-8 lg:p-10 animate-fade-in-up max-w-[1400px] mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-charcoal dark:text-white tracking-tight">Ad & Promo Manager</h1>
          <p className="text-sm text-slate-500 font-medium mt-1">Submit visual banners for your storefront. Admins will review before they go live.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Ad Submission Form */}
        <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 rounded-[2.5rem] shadow-sm p-8 h-fit space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-primary/10 rounded-lg">
               <UploadCloud size={20} className="text-primary" />
            </div>
            <h2 className="font-bold text-charcoal dark:text-white">New Promo Request</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 px-1">Promo Title</label>
              <input required value={title} onChange={e => setTitle(e.target.value)} type="text" placeholder="e.g. 50% Off Flash Sale" className="w-full px-5 py-4 bg-slate-50 dark:bg-zinc-800/50 border border-slate-200 dark:border-white/5 rounded-2xl focus:border-primary focus:outline-none transition-all text-sm font-medium" />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 px-1">Category Targeting</label>
              <select 
                value={category} 
                onChange={e => setCategory(e.target.value)}
                className="w-full px-5 py-4 bg-slate-50 dark:bg-zinc-800/50 border border-slate-200 dark:border-white/5 rounded-2xl focus:border-primary focus:outline-none transition-all text-sm font-medium appearance-none"
              >
                <option>Fashion</option>
                <option>Electronics</option>
                <option>Food & Dining</option>
                <option>Health & Beauty</option>
                <option>Others</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 px-1 flex items-center gap-1.5"><Calendar size={12}/> Start Date</label>
                  <input required value={startDate} onChange={e => setStartDate(e.target.value)} type="date" className="w-full px-5 py-4 bg-slate-50 dark:bg-zinc-800/50 border border-slate-200 dark:border-white/5 rounded-2xl focus:border-primary focus:outline-none transition-all text-sm font-medium" />
               </div>
               <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 px-1 flex items-center gap-1.5"><Calendar size={12}/> End Date</label>
                  <input required value={endDate} onChange={e => setEndDate(e.target.value)} type="date" className="w-full px-5 py-4 bg-slate-50 dark:bg-zinc-800/50 border border-slate-200 dark:border-white/5 rounded-2xl focus:border-primary focus:outline-none transition-all text-sm font-medium" />
               </div>
            </div>

            <div className="relative border-2 border-dashed border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-zinc-800/20 rounded-2xl flex flex-col items-center justify-center p-8 text-center min-h-[160px] group cursor-pointer hover:border-primary transition-all overflow-hidden">
               <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
               {promoImage ? (
                 <img src={promoImage} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
               ) : (
                 <>
                   <UploadCloud size={24} className="text-slate-400 group-hover:text-primary mb-3 transition-colors" />
                   <h4 className="text-sm font-bold text-charcoal dark:text-white mb-1">Click to Upload Banner</h4>
                   <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Recommended: 1200x800 px</p>
                 </>
               )}
            </div>

            <button disabled={isSubmitting || !promoImage} type="submit" className="w-full py-4 bg-primary text-white rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 shadow-xl shadow-primary/20">
              {isSubmitting ? <Loader2 size={16} className="animate-spin mx-auto" /> : 'Request Promotion'}
            </button>
          </div>
        </form>

        {/* Live Ad Status */}
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4 px-2">
              <h2 className="font-bold text-charcoal dark:text-white tracking-tight flex items-center gap-2"><Clock size={16} className="text-primary"/> Promotion History & Status</h2>
           </div>

           <div className="grid gap-4">
             {loading ? (
               <div className="p-8 text-center text-slate-400 uppercase tracking-widest text-xs font-bold animate-pulse">Loading Your Campaigns...</div>
             ) : promos.length === 0 ? (
               <div className="p-16 text-center bg-slate-50 dark:bg-zinc-900/40 rounded-[2.5rem] border border-dashed border-slate-200 dark:border-white/10">
                 <Presentation className="mx-auto text-slate-300 mb-4" size={48} />
                 <h4 className="text-slate-500 font-bold mb-1">No Active Promotions</h4>
                 <p className="text-xs text-slate-400">Your submitted ads will appear here once you request them.</p>
               </div>
             ) : (
               promos.map((promo) => (
                  <div key={promo.id} className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5 rounded-3xl p-5 flex items-center gap-6 shadow-sm group hover:border-primary/30 transition-all">
                    <div className="w-40 h-24 rounded-2xl bg-slate-100 dark:bg-zinc-800 flex items-center justify-center overflow-hidden shrink-0 border border-slate-100 dark:border-white/5">
                       <img src={promo.promoImage} alt={promo.title} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" />
                    </div>
                    
                    <div className="flex-1 space-y-1">
                       <div className="flex items-start justify-between">
                          <h4 className="font-bold text-charcoal dark:text-white text-lg">{promo.title}</h4>
                          <span className="text-[10px] font-black text-slate-400 bg-slate-50 dark:bg-zinc-800 px-2 py-1 rounded-md uppercase tracking-tight">
                            {promo.category}
                          </span>
                       </div>
                       
                       <p className="text-[10px] text-slate-500 font-medium">
                         Schedule: {new Date(promo.startDate).toLocaleDateString()} — {new Date(promo.endDate).toLocaleDateString()}
                       </p>

                       <div className="flex items-center gap-4 mt-3">
                          {promo.status === 'APPROVED' && (
                             <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-600 border border-green-100 dark:border-green-800/40 text-[9px] font-black uppercase tracking-widest"><CheckCircle size={12}/> Live in Public-View</span>
                          )}
                          {promo.status === 'PENDING' && (
                             <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-amber-600 border border-amber-100 dark:border-amber-900/40 text-[9px] font-black uppercase tracking-widest animate-pulse"><Clock size={12}/> Review in Progress</span>
                          )}
                          {promo.status === 'REJECTED' && (
                             <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 dark:bg-red-900/20 text-primary border border-red-100 dark:border-red-800/40 text-[9px] font-black uppercase tracking-widest"><ShieldAlert size={12}/> Rejected</span>
                          )}

                          <div className="flex-1" />
                          <button 
                            onClick={async () => {
                              const { deletePromo } = await import('@/app/actions/ads');
                              await deletePromo(promo.id);
                              fetchPromos();
                            }}
                            className="p-2 text-slate-400 hover:text-primary transition-colors hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                          >
                             <Trash2 size={16} />
                          </button>
                       </div>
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

