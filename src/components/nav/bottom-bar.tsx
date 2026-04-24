'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, CalendarRange, MapPin, ListTodo, Wrench,
} from 'lucide-react';

const navItems = [
  { href: '/',             label: 'Home',     icon: LayoutDashboard },
  { href: '/weekly-plan',  label: 'Plan',     icon: CalendarRange },
  { href: '/zones',        label: 'Zones',    icon: MapPin },
  { href: '/tasks',        label: 'Tasks',    icon: ListTodo },
  { href: '/equipment',    label: 'Equip',    icon: Wrench },
];

export function BottomBar() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 z-50 flex w-full items-center justify-around border-t border-[var(--rbf-outline-variant)] bg-white px-2 pb-[env(safe-area-inset-bottom,8px)] pt-2 shadow-[0_-2px_8px_rgba(0,0,0,0.06)]">
      {navItems.map((item) => {
        const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 transition ${
              isActive
                ? 'bg-[var(--rbf-surface-low)] text-[var(--rbf-primary)]'
                : 'text-[var(--rbf-on-surface-variant)]'
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
