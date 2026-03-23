'use client';

import { useState, useEffect } from 'react';
import { AreaSlot } from '@srmall/database';
import { getAreaSlots, upsertAreaSlot, deleteAreaSlot } from '@/app/actions/space-slot';
import { Plus, Search, Map, LayoutGrid, List, SlidersHorizontal, Trash2, Edit3, Camera, Save, X, ExternalLink, Zap, Droplets, Info, Ruler, CreditCard } from 'lucide-react';

export default function SpaceManagerPage() {
  const [slots, setSlots] = useState<AreaSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [activeSlot, setActiveSlot] = useState<Partial<AreaSlot> | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadSlots();
  }, []);

  const loadSlots = async () => {
    setLoading(true);
    const result = await getAreaSlots();
    if (result.success && result.data) {
      setSlots(result.data);
    }
    setLoading(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSlot?.unit_id) return;

    const result = await upsertAreaSlot({
      id: activeSlot.id,
      unit_id: activeSlot.unit_id,
      status: activeSlot.status || 'AVAILABLE',
      sqm_size: activeSlot.sqm_size || 0,
      base_rent: activeSlot.base_rent || 0,
      space_images: activeSlot.space_images || [],
    });

    if (result.success) {
      setIsEditing(false);
      setActiveSlot(null);
      loadSlots();
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this space?')) return;
    const result = await deleteAreaSlot(id);
    if (result.success) {
      loadSlots();
    }
  };

  const filteredSlots = slots.filter(s =>
    s.unit_id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white p-8">
      {/* Header section with Enterprise theme */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 text-[#BE1E2D] mb-2 uppercase tracking-[0.3em] font-semibold text-xs">
            <Map size={14} />
            Physical Asset Repository
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">Mall Blueprint & Space Catalog</h1>
          <p className="text-white/40 mt-2 max-w-xl">
            Manage your physical retail inventory. Real-time status sync between internal management and the public-facing concierge map.
          </p>
        </div>

        <button
          onClick={() => {
            setActiveSlot({ unit_id: '', status: 'AVAILABLE', sqm_size: 0, base_rent: 0, space_images: [] });
            setIsEditing(true);
          }}
          className="flex items-center gap-2 px-6 py-3 bg-[#BE1E2D] hover:bg-[#A31926] text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-[#BE1E2D]/20 active:scale-95 whitespace-nowrap"
        >
          <Plus size={20} />
          Append New Unit
        </button>
      </div>

      {/* Control Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative flex items-center">
          <Search className="absolute left-4 text-white/30" size={18} />
          <input
            type="text"
            placeholder="Filter by Unit ID (e.g., L1-105)..."
            className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-[#BE1E2D]/50 transition-all placeholder:text-white/20"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 p-1.5 bg-white/5 border border-white/10 rounded-xl self-start md:self-auto">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white/10 text-white shadow-md' : 'text-white/40 hover:text-white'}`}
          >
            <LayoutGrid size={20} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white/10 text-white shadow-md' : 'text-white/40 hover:text-white'}`}
          >
            <List size={20} />
          </button>
          <div className="w-px h-6 bg-white/10 mx-1" />
          <button className="p-2 text-white/40 hover:text-white transition-all">
            <SlidersHorizontal size={20} />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center h-64 text-white/30 gap-4">
          <div className="w-12 h-12 border-2 border-[#BE1E2D]/20 border-t-[#BE1E2D] rounded-full animate-spin" />
          <p className="animate-pulse tracking-widest uppercase text-[10px] font-bold">Synchronizing Data</p>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'}>
          {filteredSlots.map((slot) => (
            <div
              key={slot.id}
              className={`group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#BE1E2D]/40 transition-all ${viewMode === 'list' ? 'flex items-center p-4 gap-6' : ''}`}
            >
              {viewMode === 'grid' ? (
                <div className="relative h-48 bg-black/40">
                  {slot.space_images?.[0] ? (
                    <img
                      src={slot.space_images[0]}
                      alt={slot.unit_id}
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-500 scale-100 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-white/10">
                      <Camera size={32} strokeWidth={1} />
                      <span className="text-[10px] uppercase tracking-widest mt-2">No Images Linked</span>
                    </div>
                  )}

                  <div className="absolute top-4 right-4 flex gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <button
                      onClick={() => {
                        setActiveSlot(slot);
                        setIsEditing(true);
                      }}
                      className="p-2 bg-white text-black rounded-lg hover:bg-[#BE1E2D] hover:text-white transition-all"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(slot.id)}
                      className="p-2 bg-white text-black rounded-lg hover:bg-red-600 hover:text-white transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="w-16 h-16 bg-black/40 rounded-xl flex items-center justify-center text-white/20 shrink-0 border border-white/5">
                  {slot.space_images?.[0] ? (
                    <img src={slot.space_images[0]} className="w-full h-full object-cover rounded-lg" />
                  ) : (
                    <Camera size={20} />
                  )}
                </div>
              )}

              <div className={viewMode === 'grid' ? 'p-6' : 'flex-1 grid grid-cols-4 items-center gap-4'}>
                {viewMode === 'grid' ? (
                  <>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold tracking-tight">{slot.unit_id}</h3>
                        <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mt-1">Universal Asset Reference</p>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-tighter uppercase ${slot.status === 'AVAILABLE' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                        slot.status === 'OCCUPIED' ? 'bg-red-500/10 text-red-500 border border-red-500/20' :
                          'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                        }`}>
                        {slot.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                        <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest mb-1">Floor Space</p>
                        <p className="font-semibold text-sm">{slot.sqm_size} sqm</p>
                      </div>
                      <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                        <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest mb-1">Rental Cost</p>
                        <p className="font-semibold text-sm">₱{slot.base_rent.toLocaleString()}</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="text-lg font-bold">{slot.unit_id}</h3>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${slot.status === 'AVAILABLE' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]' :
                        slot.status === 'OCCUPIED' ? 'bg-red-500' : 'bg-yellow-500'
                        }`} />
                      <span className="text-xs text-white/60 tracking-wider font-semibold uppercase">{slot.status}</span>
                    </div>
                    <p className="text-sm font-medium text-white/60">{slot.sqm_size} sqm <span className="mx-2 text-white/10">|</span> ₱{slot.base_rent.toLocaleString()}</p>
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <button
                        onClick={() => {
                          setActiveSlot(slot);
                          setIsEditing(true);
                        }}
                        className="p-2 hover:bg-[#BE1E2D] rounded-lg transition-all"
                      >
                        <Edit3 size={18} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Slide-over Editor (crimson themed) */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-md animate-in fade-in duration-500">
          <div className="w-full max-w-xl bg-[#141414] border-l border-white/10 p-10 flex flex-col h-full animate-in slide-in-from-right duration-500">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">Configuration Console</h2>
                <p className="text-white/40 text-xs uppercase tracking-[0.2em] font-bold mt-1">Module: Universal Asset Editor</p>
              </div>
              <button
                onClick={() => setIsEditing(false)}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-full transition-all text-white/50 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-8 flex-1 overflow-y-auto pr-2 custom-scrollbar">
              <div className="space-y-6">
                {/* Asset Identity */}
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Asset Identity Reference</label>
                  <input
                    type="text"
                    placeholder="e.g., L1-101 (Level 1, Unit 101)"
                    className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-lg font-bold focus:outline-none focus:border-[#BE1E2D] transition-all"
                    value={activeSlot?.unit_id || ''}
                    onChange={(e) => setActiveSlot({ ...activeSlot!, unit_id: e.target.value })}
                    required
                  />
                </div>

                {/* Physical Specifications */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Floor Area (SQM)</label>
                    <div className="relative">
                      <input
                        type="number"
                        className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#BE1E2D] transition-all pl-12"
                        value={activeSlot?.sqm_size || ''}
                        onChange={(e) => setActiveSlot({ ...activeSlot!, sqm_size: parseFloat(e.target.value) })}
                        required
                      />
                      <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Base Rent (Monthly)</label>
                    <div className="relative">
                      <input
                        type="number"
                        className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#BE1E2D] transition-all pl-12"
                        value={activeSlot?.base_rent || ''}
                        onChange={(e) => setActiveSlot({ ...activeSlot!, base_rent: parseFloat(e.target.value) })}
                        required
                      />
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                    </div>
                  </div>
                </div>

                {/* Availability Status Override */}
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Inventory Lifecycle Status</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['AVAILABLE', 'OCCUPIED', 'MAINTENANCE'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setActiveSlot({ ...activeSlot!, status: status as any })}
                        className={`p-4 rounded-xl border text-[10px] font-extrabold tracking-widest transition-all ${activeSlot?.status === status
                          ? 'bg-[#BE1E2D] border-[#BE1E2D] text-white shadow-[0_0_15px_rgba(190,30,45,0.3)]'
                          : 'bg-white/5 border-white/10 text-white/30 hover:bg-white/10 hover:text-white/60'
                          }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Utility Linkage */}
                <div className="p-4 bg-[#BE1E2D]/5 rounded-2xl border border-[#BE1E2D]/10">
                  <div className="flex items-center gap-2 text-[#BE1E2D] mb-3">
                    <Zap size={16} />
                    <span className="text-xs font-bold uppercase tracking-widest">Utility Integration Reference</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <p className="text-[9px] text-white/40 uppercase font-black">Electricity Meter ID</p>
                      <p className="text-sm font-bold text-white/80">E-REF-9921</p>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-[9px] text-white/40 uppercase font-black">Water Main Reference</p>
                      <p className="text-sm font-bold text-white/80">W-L1-B4-2</p>
                    </div>
                  </div>
                </div>

                {/* Multi-Image Gallery Manager */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Visual Asset Management</label>
                    <button
                      type="button"
                      className="text-[10px] text-[#BE1E2D] font-black uppercase hover:underline"
                      onClick={() => {
                        const url = prompt('Enter Image URL:');
                        if (url) setActiveSlot({ ...activeSlot!, space_images: [...(activeSlot?.space_images || []), url] });
                      }}
                    >
                      Push New URL
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {activeSlot?.space_images?.map((img: string, i: number) => (
                      <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-white/10 group/img">
                        <img src={img} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => {
                            const newImages = [...(activeSlot?.space_images || [])];
                            newImages.splice(i, 1);
                            setActiveSlot({ ...activeSlot!, space_images: newImages });
                          }}
                          className="absolute inset-0 bg-red-600/80 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-all text-white"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      className="aspect-square rounded-xl border-2 border-dashed border-white/10 hover:border-[#BE1E2D]/50 hover:bg-[#BE1E2D]/5 transition-all flex flex-col items-center justify-center text-white/20 hover:text-[#BE1E2D]"
                    >
                      <Plus size={24} />
                      <span className="text-[9px] font-bold uppercase mt-2">Append</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-10 flex gap-4 sticky bottom-0 bg-[#141414] pb-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-xl transition-all"
                >
                  Discard Changes
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 bg-[#BE1E2D] hover:bg-[#A31926] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#BE1E2D]/20 flex items-center justify-center gap-2"
                >
                  <Save size={18} />
                  Commit to Ledger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
