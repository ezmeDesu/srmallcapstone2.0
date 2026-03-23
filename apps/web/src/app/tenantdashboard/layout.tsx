'use client';

import { TenantSidebar } from '@/components/tenant/sidebar';
import { TenantNavbar } from '@/components/tenant/navbar';
import { useAuth } from '@/app/providers';
import { LoginModal } from '@/components/login-modal';
import React, { useState } from 'react';
import { Lock, LogIn } from 'lucide-react';

export default function TenantLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useAuth();
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-8">
        <div className="max-w-md w-full text-center space-y-8 animate-fade-in-up">
           <div className="w-24 h-24 bg-primary/10 rounded-[2.5rem] flex items-center justify-center text-primary mx-auto border border-primary/20 rotate-3">
             <Lock size={48} />
           </div>
           <h1 className="text-4xl font-black text-white uppercase tracking-tighter italic">Terminal Locked</h1>
           <p className="text-slate-500 font-medium">Authentication is required to access the Business Management suite.</p>
           <button 
             onClick={() => setIsLoginOpen(true)}
             className="w-full py-5 bg-primary text-white rounded-3xl font-black uppercase tracking-widest flex items-center justify-center gap-4 hover:scale-105 transition-all shadow-xl shadow-primary/30"
           >
             <LogIn size={20} /> Authorize Session
           </button>
           <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black font-sans selection:bg-primary selection:text-white flex border-none border-0 m-0 p-0">
      <TenantNavbar />
      <TenantSidebar />
      <main className="flex-1 ml-72 pt-20 flex flex-col min-h-screen w-[calc(100%-18rem)]">
        <div className="flex-1 overflow-x-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}
