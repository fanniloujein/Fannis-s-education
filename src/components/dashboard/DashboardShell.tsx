"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bell, LogOut, CalendarClock, CreditCard, ClipboardList, MessageSquare, UserPlus, Check } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { LucideIcon } from "lucide-react";
import { AppNotification } from "@/data/demo";

export interface NavItem {
  label: string;
  icon: LucideIcon;
  key: string;
}

interface DashboardShellProps {
  roleLabel: string;
  userName: string;
  navItems: NavItem[];
  activeKey: string;
  onNavigate: (key: string) => void;
  notifications?: AppNotification[];
  children: React.ReactNode;
}

const notificationIcon: Record<AppNotification["type"], LucideIcon> = {
  RAPPEL_SEANCE: CalendarClock,
  PAIEMENT: CreditCard,
  RAPPORT: ClipboardList,
  MESSAGE: MessageSquare,
  INSCRIPTION: UserPlus
};

export default function DashboardShell({
  roleLabel,
  userName,
  navItems,
  activeKey,
  onNavigate,
  notifications: initialNotifications = [],
  children
}: DashboardShellProps) {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [panelOpen, setPanelOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setPanelOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function markAsRead(id: string) {
    setNotifications((list) => list.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  function markAllRead() {
    setNotifications((list) => list.map((n) => ({ ...n, read: true })));
  }

  return (
    <div className="min-h-screen bg-navy-50/40 lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="hidden border-r border-navy-500/10 bg-white lg:flex lg:flex-col">
        <div className="px-6 py-6">
          <Link href="/">
            <Logo />
          </Link>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                activeKey === item.key ? "bg-navy-500 text-white" : "text-ink/60 hover:bg-navy-50 hover:text-navy-600"
              }`}
            >
              <item.icon size={17} />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="border-t border-navy-500/10 p-4">
          <Link href="/login" className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-ink/50 hover:bg-navy-50">
            <LogOut size={17} /> Déconnexion
          </Link>
        </div>
      </aside>

      <div className="flex flex-col">
        <header className="flex items-center justify-between border-b border-navy-500/10 bg-white px-6 py-4">
          <div className="lg:hidden">
            <Logo iconOnly />
          </div>
          <div className="hidden lg:block">
            <p className="text-sm font-semibold">{roleLabel}</p>
            <p className="text-xs text-ink/50">Bienvenue, {userName}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative" ref={panelRef}>
              <button
                onClick={() => setPanelOpen((o) => !o)}
                className="relative rounded-full p-2 text-ink/60 hover:bg-navy-50"
                aria-label="Notifications"
                aria-expanded={panelOpen}
              >
                <Bell size={19} />
                {unreadCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-coral-500 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {panelOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-xl border border-navy-500/10 bg-white shadow-card">
                  <div className="flex items-center justify-between border-b border-navy-500/10 px-4 py-3">
                    <p className="text-sm font-semibold">Notifications</p>
                    {unreadCount > 0 && (
                      <button onClick={markAllRead} className="text-xs font-medium text-navy-500 hover:underline">
                        Tout marquer comme lu
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length === 0 && (
                      <p className="px-4 py-6 text-center text-sm text-ink/50">Aucune notification</p>
                    )}
                    {notifications.map((n) => {
                      const Icon = notificationIcon[n.type];
                      return (
                        <button
                          key={n.id}
                          onClick={() => markAsRead(n.id)}
                          className={`flex w-full items-start gap-3 border-b border-navy-500/5 px-4 py-3 text-left last:border-0 hover:bg-navy-50/60 ${
                            !n.read ? "bg-navy-50/40" : ""
                          }`}
                        >
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-500">
                            <Icon size={15} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium">{n.title}</p>
                            <p className="mt-0.5 text-xs text-ink/55">{n.message}</p>
                          </div>
                          {!n.read ? (
                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sky-500" />
                          ) : (
                            <Check size={14} className="mt-1 shrink-0 text-leaf-500" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-500 text-sm font-semibold text-white">
              {userName.charAt(0)}
            </div>
          </div>
        </header>

        {/* Navigation mobile, façon onglets de classeur */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-navy-500/10 bg-white px-4 pt-3 lg:hidden">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              data-active={activeKey === item.key}
              className="binder-tab shrink-0"
            >
              {item.label}
            </button>
          ))}
        </div>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
