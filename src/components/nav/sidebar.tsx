'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, CalendarRange, Calendar, MapPin,
  Sprout, Wrench, ListTodo, Truck, Sparkles,
} from 'lucide-react';

const navItems = [
  { href: '/',             label: 'Dashboard',    icon: LayoutDashboard },
  { href: '/weekly-plan',  label: 'Weekly Plan',  icon: CalendarRange },
  { href: '/calendar',     label: 'Calendar',     icon: Calendar },
  { href: '/zones',        label: 'Zones / Assets', icon: MapPin },
  { href: '/plants',       label: 'Plants',       icon: Sprout },
  { href: '/tasks',        label: 'Tasks',        icon: ListTodo },
  { href: '/equipment',    label: 'Equipment',    icon: Wrench },
  { href: '/vendors',      label: 'Vendors',      icon: Truck },
  { href: '/chat',         label: 'Ask AI',       icon: Sparkles },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-[var(--rbf-outline-variant)]">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-[var(--rbf-outline-variant)]">
        <div className="h-10 w-10 rounded-full bg-[var(--rbf-primary)] flex items-center justify-center">
          <Sprout className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--rbf-primary)]">Farm Hub</p>
          <h1 className="text-lg font-extrabold tracking-tight text-[var(--rbf-on-surface)]">Rock Bottom Farm</h1>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                isActive
                  ? 'bg-[var(--rbf-surface-low)] text-[var(--rbf-primary)]'
                  : 'text-[var(--rbf-on-surface-variant)] hover:bg-[var(--rbf-surface-low)] hover:text-[var(--rbf-on-surface)]'
              }`}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
