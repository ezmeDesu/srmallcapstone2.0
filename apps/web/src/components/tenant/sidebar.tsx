'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Store, Presentation, MessageSquare, Receipt, Star } from 'lucide-react';

const navItems = [
  { href: '/tenantdashboard', label: 'Store Overview', icon: LayoutDashboard },
  { href: '/tenantdashboard/digital-storefront', label: 'Digital Storefront', icon: Store },
  { href: '/tenantdashboard/ad-promo-manager', label: 'Ad & Promo Manager', icon: Presentation },
  { href: '/tenantdashboard/customer-messenger', label: 'Customer Messenger', icon: MessageSquare },
  { href: '/tenantdashboard/lease-payments', label: 'Lease & Payments', icon: Receipt },
  { href: '/tenantdashboard/feedback-reviews', label: 'Feedback & Reviews', icon: Star },
];

export const TenantSidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-72 bg-charcoal dark:bg-zinc-950 border-r border-slate-800 flex flex-col h-[calc(100vh-5rem)] fixed top-20 left-0 z-40 shadow-xl">
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
        <div className="px-3 mb-4">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Business Management</p>
        </div>

        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${isActive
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
