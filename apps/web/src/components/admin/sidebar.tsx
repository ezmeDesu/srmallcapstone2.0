'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Calendar, MessageSquare, ShieldAlert, Presentation, Palette } from 'lucide-react';

const navItems = [
  { href: '/admindashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admindashboard/space-manager', label: 'Space Inventory Manager', icon: Presentation },
  { href: '/admindashboard/messenger-hub', label: 'Messenger Command Hub', icon: MessageSquare },
  { href: '/admindashboard/tenant-monitoring', label: 'Tenant Monitoring', icon: Users },
  { href: '/admindashboard/ad-scheduler', label: 'Ad Scheduler', icon: Presentation },
  { href: '/admindashboard/reservation-queue', label: 'Reservation Queue', icon: Calendar },
  { href: '/admindashboard/feedback-moderation', label: 'Feedback Moderation', icon: ShieldAlert },
  { href: '/admindashboard/user-management', label: 'User Management & Blacklist', icon: ShieldAlert },
  { href: '/admindashboard/site-config', label: 'Public-View CMS', icon: Palette },
];

export const AdminSidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-72 bg-charcoal dark:bg-zinc-950 border-r border-slate-800 flex flex-col h-[calc(100vh-5rem)] fixed top-20 left-0 z-40">
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
        <div className="px-3 mb-4">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Security & Oversight</p>
        </div>
        
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${
                isActive 
                  ? 'bg-primary/20 text-primary border border-primary/20' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-primary' : 'text-slate-400'} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
};
