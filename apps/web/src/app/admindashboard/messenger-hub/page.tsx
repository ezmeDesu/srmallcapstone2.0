'use client';

import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Send, ShieldAlert, Ban, MapPin, CalendarPlus } from 'lucide-react';

const MOCK_CHATS = [
  { id: 1, user: 'Sarah Jenkins', type: 'Booking Request', status: 'Unread', lastMsg: 'I am interested in the GF-A12 slot for my new cafe.', time: '10:42 AM', isBlacklisted: false, linkedSlot: 'GF-A12', slotStatus: 'Available' },
  { id: 2, user: 'Mike Chen', type: 'Tenant Inquiry', status: 'Read', lastMsg: 'When does the mall close on holidays?', time: 'Yesterday', isBlacklisted: false },
  { id: 3, user: 'Spammer99', type: 'Support', status: 'Read', lastMsg: 'Cheap shoes here!!! link', time: 'Yesterday', isBlacklisted: true, linkedSlot: null },
  { id: 4, user: 'Emma Ross', type: 'Booking Request', status: 'Read', lastMsg: 'Is the event center available next month?', time: 'Nov 12', isBlacklisted: false, linkedSlot: 'EVT-C1', slotStatus: 'Reserved' },
];

export default function MessengerHub() {
  const [activeChat, setActiveChat] = useState(MOCK_CHATS[0]);
  const [filter, setFilter] = useState('All');

  const filteredChats = MOCK_CHATS.filter(c => filter === 'All' || c.type.includes(filter.replace('Booking', 'Booking Request').replace('Tenant', 'Tenant Inquiry')) || c.status === filter);

  return (
    <div className="h-screen flex flex-col pt-10 px-8 pb-8 animate-fade-in-up">
      <div className="mb-6 flex items-end justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-black text-charcoal dark:text-white tracking-tight">Messenger Command Hub</h1>
          <p className="text-sm text-slate-500 font-medium mt-1">Centralized management for bookings, inquiries, and tenant support.</p>
        </div>
      </div>

      <div className="flex-1 bg-white dark:bg-zinc-900 rounded-[2rem] shadow-sm border border-slate-100 dark:border-white/5 flex overflow-hidden">
        
        {/* Left Column (Inbox) */}
        <div className="w-80 border-r border-slate-100 dark:border-white/5 flex flex-col bg-slate-50/50 dark:bg-zinc-900">
          <div className="p-5 border-b border-slate-100 dark:border-white/5 space-y-4">
            <div className="relative">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search conversations..." className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-zinc-800 rounded-xl border border-slate-200 dark:border-white/10 text-sm font-medium focus:border-primary outline-none" />
            </div>
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
              {['All', 'Unread', 'Booking', 'Tenant'].map(f => (
                <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                    filter === f ? 'bg-charcoal text-white dark:bg-white dark:text-black' : 'bg-white dark:bg-zinc-800 text-slate-500 border border-slate-200 dark:border-white/10 hover:border-slate-300'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {filteredChats.map(chat => (
              <div 
                key={chat.id}
                onClick={() => setActiveChat(chat)}
                className={`p-5 border-b border-slate-100 dark:border-white/5 cursor-pointer transition-colors ${
                  activeChat.id === chat.id ? 'bg-primary/5 dark:bg-primary/10 border-l-4 border-l-primary' : 'hover:bg-white dark:hover:bg-zinc-800/50 border-l-4 border-l-transparent'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h4 className={`text-sm font-bold ${chat.status === 'Unread' ? 'text-charcoal dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>{chat.user}</h4>
                  <span className="text-[9px] font-bold text-slate-400 uppercase">{chat.time}</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${
                    chat.type === 'Booking Request' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30' : 'bg-slate-100 text-slate-500 dark:bg-zinc-800'
                  }`}>{chat.type}</span>
                </div>
                <p className="text-xs text-slate-500 font-medium truncate">{chat.lastMsg}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Center Column (Chat Window) */}
        <div className="flex-1 flex flex-col bg-white dark:bg-zinc-950">
          <div className="h-16 border-b border-slate-100 dark:border-white/5 flex items-center justify-between px-6 shadow-sm z-10">
            <div className="flex items-center gap-3">
              <h3 className="font-bold text-charcoal dark:text-white">{activeChat.user}</h3>
              {activeChat.isBlacklisted && (
                 <span className="text-[10px] bg-primary text-white font-bold uppercase tracking-widest px-2 py-0.5 rounded-full flex items-center gap-1"><Ban size={10} /> Blacklisted</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-3 py-1.5 bg-red-50 text-primary hover:bg-primary hover:text-white rounded-lg text-xs font-bold transition-all border border-red-100">
                <ShieldAlert size={14} /> Blacklist User
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/30 dark:bg-black/20">
             {/* Mock Chat bubbles */}
             <div className="flex flex-col items-start">
               <div className="max-w-[70%] bg-white dark:bg-zinc-800 border border-slate-200 dark:border-white/10 rounded-2xl rounded-tl-sm px-5 py-3 shadow-sm">
                 <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{activeChat.lastMsg}</p>
                 {activeChat.linkedSlot && (
                    <div className="mt-3 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-white/10 p-3 rounded-xl flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600"><MapPin size={16} /></div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Linked Space</p>
                        <p className="text-sm font-bold text-charcoal dark:text-white">{activeChat.linkedSlot}</p>
                      </div>
                    </div>
                 )}
               </div>
               <span className="text-[9px] font-bold text-slate-400 uppercase mt-2 ml-1">{activeChat.time}</span>
             </div>
          </div>

          <div className="p-5 border-t border-slate-100 dark:border-white/5 bg-white dark:bg-zinc-900">
             <div className="relative flex items-center bg-slate-50 dark:bg-zinc-800 rounded-xl border border-slate-200 dark:border-white/10 p-1.5 pr-2 focus-within:border-primary transition-colors">
               <input type="text" placeholder="Type a reply..." disabled={activeChat.isBlacklisted} className="flex-1 px-3 py-2 bg-transparent outline-none text-sm font-medium disabled:opacity-50" />
               <button disabled={activeChat.isBlacklisted} className="p-2.5 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50 shadow-sm"><Send size={16} /></button>
             </div>
          </div>
        </div>

        {/* Right Column (Context Panel) */}
        <div className="w-80 border-l border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-zinc-900 overflow-y-auto">
          <div className="p-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2"><MoreVertical size={14}/> Context Panel</h3>
            
            <div className="space-y-6">
              {/* Profile Card */}
              <div className="bg-white dark:bg-zinc-800 p-5 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">{activeChat.user.charAt(0)}</div>
                  <div>
                    <h4 className="font-bold text-charcoal dark:text-white">{activeChat.user}</h4>
                    <p className={`text-[10px] font-bold uppercase tracking-wider ${activeChat.isBlacklisted ? 'text-primary' : 'text-green-500'}`}>
                      {activeChat.isBlacklisted ? 'Restricted' : 'Active Member'}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center pt-4 border-t border-slate-100 dark:border-white/5">
                  <div>
                    <p className="text-lg font-black text-charcoal dark:text-white">2</p>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 mt-1">Bookings</p>
                  </div>
                  <div>
                    <p className="text-lg font-black text-charcoal dark:text-white">0</p>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 mt-1">Offenses</p>
                  </div>
                </div>
              </div>

              {/* Space Interest Module */}
              {activeChat.linkedSlot && (
                <div className="bg-white dark:bg-zinc-800 p-5 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Space Interest</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Target Area</span>
                      <span className="text-sm font-black text-charcoal dark:text-white">{activeChat.linkedSlot}</span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-50 dark:bg-zinc-900 p-3 rounded-lg border border-slate-100 dark:border-white/5">
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Status</span>
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${activeChat.slotStatus === 'Available' ? 'bg-green-500' : 'bg-amber-500 animate-pulse'}`}></span>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${activeChat.slotStatus === 'Available' ? 'text-green-600' : 'text-amber-500'}`}>
                          {activeChat.slotStatus}
                        </span>
                      </div>
                    </div>
                    
                    {activeChat.slotStatus === 'Available' && !activeChat.isBlacklisted && (
                      <button className="w-full mt-2 flex items-center justify-center gap-2 py-3 bg-charcoal dark:bg-white text-white dark:text-black font-bold text-xs rounded-xl hover:scale-[1.02] transition-transform shadow-lg">
                        <CalendarPlus size={16} /> Convert to Booking
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
