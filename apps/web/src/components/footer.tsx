import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Globe } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-charcoal text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* About SR Mall */}
        <div className="col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center font-bold">
              S
            </div>
            <span className="text-xl font-bold">SR-MANAGE</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            The ultimate destination for shopping, dining, and leisure. We're committed to delivering a superior experience for all visitors.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-primary transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              <Globe size={20} />
            </a>
          </div>
        </div>

        {/* Operational Grid */}
        <div className="col-span-1">
          <h3 className="text-lg font-bold mb-6">Operating Days</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <span className="text-sm font-medium">Physical Mall</span>
              <span className="text-xs text-slate-400">10:00 AM - 9:00 PM</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <span className="text-sm font-medium">Digital Directory</span>
              <span className="text-xs text-slate-400">24/7 Availability</span>
            </div>
          </div>
        </div>

        {/* Location & Contact */}
        <div className="col-span-1">
          <h3 className="text-lg font-bold mb-6">Find Us</h3>
          <div className="space-y-4 text-sm text-slate-400">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-primary mt-1" />
              <span>123 SR Mall Boulevard, Quezon City, Philippines 1100</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-primary" />
              <span>(02) 8888-1234</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-primary" />
              <span>info@srmall.com</span>
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="col-span-1">
          <h3 className="text-lg font-bold mb-6">Contact Admin</h3>
          <form className="space-y-3">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary transition-colors"
            />
            <textarea
              placeholder="How can we help?"
              rows={3}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary transition-colors"
            />
            <button className="w-full py-2 bg-primary text-white font-bold rounded-lg hover:bg-primary-hover transition-colors text-sm">
              Send Inquiry
            </button>
          </form>
        </div>
      </div>

      <div className="mt-20 pt-8 border-t border-white/10 text-center text-xs text-slate-500">
        &copy; 2026 SR Mall Management System. All rights reserved.
      </div>
    </footer>
  );
};
