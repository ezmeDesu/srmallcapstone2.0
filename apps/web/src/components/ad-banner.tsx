'use client';

import React, { useState, useEffect } from 'react';

// Default SR-MANAGE Ad when nothing is live
const DEFAULT_AD = {
  id: 'default',
  title: 'Luxe Summer Sale',
  description: 'Experience up to 70% off on all premium luxury brands this weekend only. Join us for a unique shopping gala.',
  imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000',
  ctaText: 'View Directory',
};

export const AdBanner = () => {
  const [ads, setAds] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetchActiveAds();
    // Real-time polling
    const interval = setInterval(fetchActiveAds, 5000);
    return () => clearInterval(interval);
  }, []);

  // Cycle through ads
  useEffect(() => {
    if (ads.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ads.length);
    }, 8000); // 8 seconds per ad slide
    return () => clearInterval(interval);
  }, [ads.length]);

  const fetchActiveAds = async () => {
    try {
      const { getActiveMallAds } = await import('@/app/actions/ads');
      const { getSiteConfig } = await import('@/app/actions/site-config');
      
      const config = await getSiteConfig();
      const dynamicDefaultAd = {
        id: 'default',
        title: config?.defaultAdTitle || 'Luxe Summer Sale',
        description: config?.defaultAdDesc || 'Experience up to 70% off on all premium luxury brands this weekend only.',
        imageUrl: config?.defaultAdImage || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000',
        ctaText: config?.defaultAdCta || 'View Directory',
      };

      const data = await getActiveMallAds();
      if (data && data.length > 0) {
        setAds(data);
      } else {
        setAds([dynamicDefaultAd]);
      }
    } catch (error) {
      console.error(error);
      if (ads.length === 0) setAds([DEFAULT_AD]); // hard fallback
    }
  };

  const activeAd = ads[currentIndex] || DEFAULT_AD;

  const handleAdClick = async (adId: string) => {
    if (adId === 'default') return;

    // Navigate to directory or shop profile
    document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative w-full h-[500px] overflow-hidden group">
      {/* High-impact Image with Dark Overlay */}
      {ads.map((ad, index) => (
        <div
          key={ad.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          <img
            src={ad.imageUrl}
            alt={ad.title}
            className="w-full h-full object-cover transition-transform duration-[20s] scale-105 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/50 to-transparent flex items-center">
            <div className="max-w-7xl mx-auto px-10 w-full">
              <div className="max-w-xl animate-fade-in-up">
                <span className="inline-block px-4 py-1.5 bg-primary text-white text-[10px] font-bold uppercase tracking-[0.2em] mb-6 rounded-full shadow-lg shadow-primary/30">
                  {ad.id === 'default' ? 'Featured Content' : 'Sponsored Content'}
                </span>
                <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
                  {ad.title}
                </h2>
                <p className="text-lg text-slate-300 mb-10 leading-relaxed font-medium line-clamp-3">
                  {ad.description || 'Visit us and experience the future of digital shopping today.'}
                </p>
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => handleAdClick(ad.id)}
                    className="px-10 py-5 bg-white text-charcoal text-sm font-bold rounded-full hover:bg-slate-100 transition-all active:scale-95 shadow-xl"
                  >
                    {ad.id === 'default' ? DEFAULT_AD.ctaText : 'View Tenant Page'}
                  </button>
                  <button className="px-8 py-5 border border-white/20 text-white text-sm font-bold rounded-full hover:bg-white/10 transition-all backdrop-blur-sm">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      {ads.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20 bg-charcoal/50 backdrop-blur-md px-3 py-2 rounded-full border border-white/10">
          {ads.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-1.5 h-1.5 rounded-full transition-all ${index === currentIndex ? 'bg-primary w-4' : 'bg-white/50 hover:bg-white'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
