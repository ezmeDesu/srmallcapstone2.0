'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ShopCard } from '@/components/shop-card';
import { AdBanner } from '@/components/ad-banner';
import { FeedbackSection } from '@/components/feedback-section';
import { ChatBox } from '@/components/chat-box';
import { Search, MapPin, Navigation, ArrowRight, MessageCircle, X, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useAuth } from '@/app/providers';
import { DigitalStorefront } from '@/types/storefront';
import { getAllStorefrontsAction } from '@/app/actions/tenant';
import { AreaSlot } from '@srmall/database';
import { getAreaSlots } from '@/app/actions/space-slot';
import SpaceDetailModal from '@/components/space-detail-modal';

export default function PublicDigitalConcierge() {
  const { isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [config, setConfig] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [shops, setShops] = useState<DigitalStorefront[]>([]);
  const [loadingShops, setLoadingShops] = useState(true);
  const [slots, setSlots] = useState<AreaSlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState<AreaSlot | null>(null);
  const [chatInitialShopName, setChatInitialShopName] = useState<string | undefined>(undefined);
  const [chatRecipient, setChatRecipient] = useState<'admin' | 'shop'>('shop');
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  useEffect(() => {
    fetchConfig();
    fetchShops();
    fetchSlots();
  }, []);

  const fetchConfig = async () => {
    try {
      const { getSiteConfig } = await import('@/app/actions/site-config');
      const data = await getSiteConfig();
      setConfig(data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchShops = async () => {
    setLoadingShops(true);
    const res = await getAllStorefrontsAction();
    if (res.success && res.data) {
      setShops(res.data);
    }
    setLoadingShops(false);
  };

  const fetchSlots = async () => {
    setLoadingSlots(true);
    const res = await getAreaSlots();
    if (res.success && res.data) {
      setSlots(res.data);
    }
    setLoadingSlots(false);
  };

  const filteredShops = shops.filter(shop => {
    const matchesSearch = shop.shop_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shop.unit_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shop.description?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === "All Categories" ||
      shop.description?.toLowerCase().includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  const filteredSlots = slots.filter(slot => {
    // If user types "event", "space", or "slot", show all available slots
    const isGenericSpaceSearch = ["event", "space", "slot", "available"].some(term =>
      searchQuery.toLowerCase().includes(term)
    );

    const matchesSearch = slot.unit_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      isGenericSpaceSearch;

    return matchesSearch && slot.status === 'AVAILABLE';
  });

  const handleSearchClick = () => {
    const isSpaceSearch = ["event", "space", "slot", "available"].some(term =>
      searchQuery.toLowerCase().includes(term)
    );

    if (isSpaceSearch && filteredSlots.length > 0) {
      document.getElementById('availability')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount(prev => prev + 3);
      setIsLoadingMore(false);
    }, 800);
  };

  const visibleShopsArray = filteredShops.slice(0, visibleCount);
  const hasMore = visibleCount < filteredShops.length;


  return (
    <div className="min-h-screen bg-white dark:bg-black font-sans selection:bg-primary selection:text-white overflow-x-hidden">
      <Navbar />

      {/* High Impact Hero Carousel */}
      <section className="w-full relative bg-black pt-20">
        <AdBanner />
      </section>

      {/* Hero Content Section */}
      {config?.isMaintenance ? (
        <section className="min-h-screen bg-charcoal flex flex-col items-center justify-center p-20 text-center animate-fade-in">
          <div className="w-24 h-24 bg-primary/20 text-primary border border-primary/40 rounded-[2.5rem] flex items-center justify-center mb-10 shadow-2xl">
            <Loader2 size={48} className="animate-spin" />
          </div>
          <h1 className="text-5xl font-black text-white mb-4 uppercase tracking-tighter">System Maintenance</h1>
          <p className="text-slate-400 font-bold max-w-lg uppercase tracking-widest text-sm leading-loose">
            We are currently upgrading the SR-MANAGE platform to serve you better. We'll be back shortly.
          </p>
        </section>
      ) : (
        <section className="relative pt-24 pb-32 overflow-hidden flex items-center justify-center min-h-[600px]">
          <div className="absolute inset-0 bg-black">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-60 transition-opacity duration-1000"
              style={{
                backgroundImage: `url(${config?.heroBgUrl || 'https://images.unsplash.com/photo-1519642918688-7e43b19245d8?auto=format&fit=crop&q=80&w=2000'})`,
                opacity: 1 - (config?.heroOverlayDark || 40) / 100
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col items-center text-center">
            <div className="max-w-4xl space-y-10">
              <div className="space-y-4">
                <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-[0.2em] rounded-full border border-primary/20 animate-fade-in shadow-sm backdrop-blur-md">
                  {config?.heroBadge || "Professional Mall Management System"}
                </span>
                <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight leading-[1.1] animate-fade-in-up drop-shadow-2xl">
                  {config?.heroTitle || "Experience the Future of Shopping."}
                </h1>
                <p className="text-lg md:text-xl text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-100 drop-shadow-lg">
                  {config?.heroSubtitle || "Discover world-class retail, dining, and workspace solutions at SR Mall — your digital concierge for everything mall-related."}
                </p>
              </div>

              <div className="relative max-w-2xl mx-auto group animate-fade-in-up delay-200">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative flex items-center bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl rounded-2xl shadow-2xl p-2 border border-white/20">
                  <Search size={22} className="ml-5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Find a shop, service, or event space..."
                    className="w-full px-5 py-4 bg-transparent text-charcoal dark:text-white focus:outline-none text-sm font-medium placeholder:text-slate-400"
                  />
                  <button
                    onClick={handleSearchClick}
                    className="px-10 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-hover transition-all active:scale-95 shadow-xl shadow-primary/30"
                  >
                    {config?.primaryBtnText || "Explore Now"}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-center gap-12 pt-6">
                <div className="text-center space-y-1">
                  <div className="text-2xl font-black text-white italic">250+</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Total Shops</div>
                </div>
                <div className="w-px h-10 bg-white/10"></div>
                <div className="text-center space-y-1 text-primary">
                  <div className="text-2xl font-black italic">Open</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">Status</div>
                </div>
                <div className="w-px h-10 bg-white/10"></div>
                <div className="text-center space-y-1">
                  <div className="text-2xl font-black text-white italic">1.2M</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Monthly Visitors</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Advertisement Video Section */}
      <section className="py-24 bg-zinc-950 relative overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 bg-[#BE1E2D]/5"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-16">

          <div className="w-full md:w-1/2 space-y-6">
            <span className="text-xs uppercase tracking-[0.2em] text-[#BE1E2D] font-black bg-[#BE1E2D]/10 px-4 py-1.5 rounded-full inline-block border border-[#BE1E2D]/20 shadow-sm">
              Featured Campaign
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-lg">
              Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BE1E2D] to-orange-500">Lifestyle.</span>
            </h2>
            <p className="text-slate-400 font-medium text-lg leading-relaxed max-w-lg">
              Watch our latest visual showcase highlighting the premier shopping and dining experiences waiting for you at SR Mall. Immerse yourself in the extraordinary.
            </p>
            <button
              onClick={() => setIsVideoModalOpen(true)}
              className="px-8 py-4 bg-[#BE1E2D] text-white font-bold rounded-xl hover:bg-[#9E1B26] transition-all shadow-xl shadow-[#BE1E2D]/30 active:scale-95 group flex items-center gap-3">
              Watch Full Campaign
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="w-full md:w-1/2 relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#BE1E2D] to-blue-600 rounded-[3rem] blur-xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative aspect-video bg-black rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
              <video
                src="/vid/Download.mp4"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-8">
                <div className="flex items-center gap-4">
                  <div
                    onClick={() => setIsVideoModalOpen(true)}
                    className="w-12 h-12 bg-[#BE1E2D] text-white rounded-full flex items-center justify-center shadow-lg border-2 border-white/20 animate-pulse cursor-pointer hover:scale-110 transition-transform"
                  >
                    <svg className="w-5 h-5 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                  <div>
                    <h4 className="text-white font-bold tracking-wide">SR Mall Cinematic Experience</h4>
                    <p className="text-slate-300 text-[10px] uppercase tracking-[0.2em] font-bold">Now Playing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Shop Directory Section */}
      <section id="directory" className="py-24 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 px-2">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] text-primary font-bold bg-primary/10 px-4 py-1.5 rounded-full inline-block">
              Premium Collection
            </span>
            <h2 className="text-5xl font-black text-charcoal dark:text-white tracking-tight">
              Mall Directory
            </h2>
            <p className="text-slate-500 font-medium text-lg leading-relaxed">
              Explore our curated selection of top-tier retail and dining experiences.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-6 py-3 bg-zinc-50 dark:bg-zinc-900 border border-slate-100 dark:border-white/5 rounded-full text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider focus:outline-none group hover:border-primary transition-colors cursor-pointer appearance-none min-w-[180px]"
            >
              <option>All Categories</option>
              <option>Food</option>
              <option>Tech</option>
              <option>Fashion</option>
              <option>Dining</option>
              <option>Electronics</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {loadingShops ? (
            <div className="col-span-full py-20 text-center space-y-4">
              <Loader2 size={40} className="animate-spin text-primary mx-auto" />
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Loading Premium Collection...</p>
            </div>
          ) : visibleShopsArray.length > 0 ? (
            visibleShopsArray.map((shop, index) => (
              <div key={shop.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
                <ShopCard
                  shop={shop}
                  onMessage={(name) => {
                    setChatInitialShopName(name);
                    setChatRecipient('shop');
                    setIsChatOpen(true);
                  }}
                />
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center bg-zinc-50 dark:bg-zinc-900 rounded-[3rem] border border-dashed border-slate-200 dark:border-white/10">
              <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">No storefronts matching your search found.</p>
            </div>
          )}
        </div>

        {hasMore && (
          <div className="mt-16 text-center">
            <button
              onClick={handleLoadMore}
              disabled={isLoadingMore}
              className="inline-flex items-center gap-3 px-8 py-4 bg-zinc-50 dark:bg-zinc-900 border border-slate-100 dark:border-white/5 rounded-2xl text-primary font-black uppercase text-xs tracking-[0.2em] group hover:bg-white dark:hover:bg-zinc-800 hover:border-primary transition-all active:scale-95 disabled:opacity-70 disabled:scale-100 shadow-sm"
            >
              {isLoadingMore ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Updating Experiences
                </>
              ) : (
                <>
                  Load More Experiences <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        )}
      </section>

      {/* Available Spaces Section */}
      <section id="availability" className="py-24 bg-zinc-50 dark:bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] text-[#BE1E2D] font-black bg-[#BE1E2D]/10 px-4 py-1.5 rounded-full inline-block">
                Leasing Opportunities
              </span>
              <h2 className="text-5xl font-black text-charcoal dark:text-white tracking-tight">
                Available Spaces
              </h2>
              <p className="text-slate-500 font-medium text-lg max-w-2xl leading-relaxed">
                Join our premium retail ecosystem. Explore available slots and start your journey at SR Mall today.
              </p>
            </div>
            <button
              className="px-8 py-4 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-[#BE1E2D] hover:text-[#BE1E2D] transition-all shadow-sm"
              onClick={() => {
                setChatInitialShopName("Leasing Inquiry");
                setChatRecipient('admin');
                setIsChatOpen(true);
              }}
            >
              Talk to Leasing Agent
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loadingSlots ? (
              <div className="col-span-full py-20 text-center">
                <Loader2 size={40} className="animate-spin text-[#BE1E2D] mx-auto" />
                <p className="mt-4 text-[10px] font-black uppercase tracking-widest text-white/30">Syncing Physical Inventory...</p>
              </div>
            ) : filteredSlots.length > 0 ? (
              filteredSlots.map((slot) => (
                <div
                  key={slot.id}
                  onClick={() => setSelectedSlot(slot)}
                  className="group relative bg-white dark:bg-zinc-900 rounded-[2rem] border border-slate-200 dark:border-white/5 overflow-hidden hover:border-[#BE1E2D]/40 transition-all cursor-pointer shadow-sm hover:shadow-2xl hover:shadow-[#BE1E2D]/10"
                >
                  <div className="aspect-[4/5] relative overflow-hidden bg-black">
                    {slot.space_images[0] ? (
                      <img
                        src={slot.space_images[0]}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/10">
                        <MapPin size={48} strokeWidth={1} />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Available Now</span>
                      </div>
                      <h4 className="text-2xl font-black text-white tracking-tight">Unit {slot.unit_id}</h4>
                    </div>
                  </div>

                  <div className="p-6 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 dark:text-white/30 uppercase tracking-widest mb-0.5">Floor Area</p>
                      <p className="text-lg font-bold text-charcoal dark:text-white">{slot.sqm_size} sqm</p>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-[#BE1E2D]/20 flex items-center justify-center text-[#BE1E2D] group-hover:bg-[#BE1E2D] group-hover:text-white transition-all">
                      <ArrowRight size={18} />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-white dark:bg-zinc-900 border border-dashed border-slate-200 dark:border-white/10 rounded-[3rem]">
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">No spaces currently available for lease.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Space Detail Modal */}
      {selectedSlot && (
        <SpaceDetailModal
          slot={selectedSlot}
          onClose={() => setSelectedSlot(null)}
          onInquire={(unitId) => {
            setChatInitialShopName(`Leasing Inquiry for Unit ${unitId}`);
            setChatRecipient('admin');
            setIsChatOpen(true);
            setSelectedSlot(null);
          }}
        />
      )}

      {/* Gated Feedback & Communication */}
      <FeedbackSection isAuthenticated={isAuthenticated} />

      {/* Location Section */}
      <section id="location" className="py-32 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-10 order-2 lg:order-1">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] text-primary font-bold bg-primary/10 px-4 py-1.5 rounded-full inline-block">
                Visit Us
              </span>
              <h2 className="text-5xl font-black text-charcoal dark:text-white tracking-tight leading-tight">
                Prime Location. <br />
                <span className="text-slate-400">Endless Access.</span>
              </h2>
            </div>

            <div className="space-y-8">
              <div className="group flex items-start gap-6 p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-slate-100 dark:border-white/5 transition-all hover:shadow-xl">
                <div className="w-14 h-14 rounded-2xl bg-white dark:bg-black flex items-center justify-center text-primary shadow-sm border border-slate-100 dark:border-white/5">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-charcoal dark:text-white mb-2">Physical Address</h4>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">
                    Crossing Villanueva, Misamis Oriental, <br />
                    9002, Philippines
                  </p>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/place/Sophie+Red+Mall/@8.6403138,124.761748,17z/data=!4m6!3m5!1s0x32ffe583faa1a8b5:0x4465b912f19f4403!8m2!3d8.6401918!4d124.7642264!16s%2Fg%2F11r9ngrmtw?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-6 p-6 rounded-3xl bg-primary text-white transition-all hover:shadow-2xl hover:shadow-primary/30 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white backdrop-blur-md">
                  <Navigation size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">Get Directions</h4>
                  <p className="text-sm text-white/70 font-medium leading-relaxed">
                    Open in Google Maps for the fastest route <br />
                    from your current location.
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="relative order-1 lg:order-2">
            <div className="aspect-square bg-slate-100 dark:bg-zinc-900 rounded-[3rem] overflow-hidden group shadow-2xl border-8 border-zinc-100 dark:border-zinc-900/50">
              <iframe
                src="https://maps.google.com/maps?q=Sophie%20Red%20Mall%20Villanueva&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale group-hover:grayscale-0 transition-all duration-700 contrast-125"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Floating Action Button for Chat - Available for all, but gated inside */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className={`fixed bottom-10 right-10 w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl shadow-primary/40 hover:scale-110 active:scale-95 transition-all z-[60] group ${isChatOpen ? 'rotate-90' : ''}`}
      >
        {isChatOpen ? <X size={32} /> : <MessageCircle size={32} />}
        {!isChatOpen && (
          <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-[10px] font-bold px-2 py-1 rounded-full border-2 border-white dark:border-black">
            LIVE
          </span>
        )}
      </button>

      <ChatBox
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        isAuthenticated={isAuthenticated}
        initialShopName={chatInitialShopName}
        initialRecipient={chatRecipient}
      />

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in zoom-in duration-300">
          <button
            onClick={() => setIsVideoModalOpen(false)}
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all"
          >
            <X size={24} />
          </button>
          <div className="w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <video
              src="/vid/Download.mp4"
              className="w-full h-full object-contain"
              controls
              autoPlay
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
