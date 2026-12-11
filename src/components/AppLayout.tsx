import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  Route,
  FileText,
  MessageSquareText,
  CheckSquare,
  LifeBuoy,
  Bell,
  Menu,
  X,
  RotateCcw,
  ShieldCheck,
  BarChart3,
  CheckCircle2,
  Info,
  AlertTriangle,
  ChevronRight,
} from 'lucide-react';
import { useTracker } from '../context/TrackerContext';

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
  badge?: number;
}

interface SidebarContentProps {
  orderId: string;
  serviceName: string;
  professionalName: string;
  primaryNav: NavItem[];
  onCloseMobile: () => void;
  onNavigateUpdates: () => void;
}

const SidebarContent: React.FC<SidebarContentProps> = ({
  orderId,
  serviceName,
  professionalName,
  primaryNav,
  onCloseMobile,
  onNavigateUpdates,
}) => (
  <div className="flex h-full flex-col bg-[#0B1F3A] text-slate-100">
    {/* Brand Header */}
    <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-display text-base font-bold tracking-tight text-white">
              eSahayak
            </span>
            <span className="rounded bg-blue-500/20 px-1.5 py-0.5 text-[10px] font-medium text-blue-200">
              TRACKER
            </span>
          </div>
          <p className="text-[11px] text-slate-400">Company Registration</p>
        </div>
      </div>
      <button
        onClick={onCloseMobile}
        className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
        aria-label="Close navigation menu"
      >
        <X className="h-5 w-5" />
      </button>
    </div>

    {/* Order Pill */}
    <div className="mx-4 mt-4 rounded-xl border border-white/10 bg-white/5 p-3">
      <div className="flex items-center justify-between text-[11px] text-slate-400">
        <span>Active Order</span>
        <span className="rounded-full bg-blue-500/20 px-2 py-0.5 font-mono text-[10px] font-medium text-blue-200">
          DEMO
        </span>
      </div>
      <div className="mt-1 font-mono text-xs font-semibold text-white">{orderId}</div>
      <div className="mt-0.5 truncate text-[11px] text-slate-300">{serviceName}</div>
    </div>

    {/* Main Nav */}
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Main Navigation">
      <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        Customer Portal
      </p>
      {primaryNav.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          onClick={onCloseMobile}
          className={({ isActive }) =>
            `group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`
          }
        >
          <span className="flex items-center gap-3">
            {item.icon}
            <span>{item.label}</span>
          </span>
          {item.badge !== undefined && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1.5 text-[11px] font-bold text-slate-950">
              {item.badge}
            </span>
          )}
        </NavLink>
      ))}

      <div className="pt-5">
        <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Product Case Study
        </p>
        <NavLink
          to="/metrics"
          onClick={onCloseMobile}
          className={({ isActive }) =>
            `group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`
          }
        >
          <span className="flex items-center gap-3">
            <BarChart3 className="h-[18px] w-[18px]" />
            <span>Success Metrics & Plan</span>
          </span>
          <ChevronRight className="h-3.5 w-3.5 opacity-50" />
        </NavLink>
      </div>
    </nav>

    {/* Assigned Professional Card in Sidebar Footer */}
    <div className="border-t border-white/10 p-4">
      <div className="flex items-center gap-3 rounded-lg bg-white/5 p-2.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500/25 text-xs font-bold text-blue-200 ring-1 ring-blue-400/30">
          PS
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-white">{professionalName}</p>
          <p className="truncate text-[11px] text-slate-400">Assigned Advisor</p>
        </div>
        <button
          onClick={onNavigateUpdates}
          className="rounded-md bg-white/10 px-2 py-1 text-[11px] font-medium text-blue-200 hover:bg-white/20"
        >
          Chat
        </button>
      </div>
    </div>
  </div>
);

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    state,
    toasts,
    dismissToast,
    markNotificationRead,
    markAllNotificationsRead,
    resetDemoData,
  } = useTracker();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const pendingActionsCount = state.actions.filter((a) => a.status === 'pending').length;
  const docIssuesCount = state.documents.filter(
    (d) => d.status === 'Required' || d.status === 'Changes Required'
  ).length;
  const unreadNotifCount = state.notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const primaryNav: NavItem[] = [
    {
      label: 'Dashboard',
      to: '/dashboard',
      icon: <LayoutDashboard className="h-[18px] w-[18px]" />,
    },
    {
      label: 'Registration Tracker',
      to: '/tracking',
      icon: <Route className="h-[18px] w-[18px]" />,
    },
    {
      label: 'Document Centre',
      to: '/documents',
      icon: <FileText className="h-[18px] w-[18px]" />,
      badge: docIssuesCount > 0 ? docIssuesCount : undefined,
    },
    {
      label: 'Professional Updates',
      to: '/updates',
      icon: <MessageSquareText className="h-[18px] w-[18px]" />,
    },
    {
      label: 'Pending Actions',
      to: '/actions',
      icon: <CheckSquare className="h-[18px] w-[18px]" />,
      badge: pendingActionsCount > 0 ? pendingActionsCount : undefined,
    },
    {
      label: 'Support & Advisor',
      to: '/support',
      icon: <LifeBuoy className="h-[18px] w-[18px]" />,
    },
  ];

  const pageTitleMap: Record<string, string> = {
    '/dashboard': 'Overview Dashboard',
    '/tracking': 'Registration Tracker',
    '/documents': 'Document Centre',
    '/updates': 'Professional Updates',
    '/actions': 'Pending Actions',
    '/support': 'Support & Help Desk',
    '/metrics': 'Product Thinking & Success Metrics',
  };

  const currentPageTitle = pageTitleMap[location.pathname] ?? 'Company Registration Tracker';

  const sidebarProps = {
    orderId: state.orderId,
    serviceName: state.serviceName,
    professionalName: state.professional.name,
    primaryNav,
    onCloseMobile: () => setMobileMenuOpen(false),
    onNavigateUpdates: () => {
      setMobileMenuOpen(false);
      navigate('/updates');
    },
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 bg-[#0B1F3A] lg:block">
        <div className="sticky top-0 h-screen">
          <SidebarContent {...sidebarProps} />
        </div>
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="relative z-10 h-full w-68 max-w-[85vw] shadow-xl"
            >
              <SidebarContent {...sidebarProps} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="truncate font-display text-base font-bold text-slate-900 sm:text-lg">
                    {currentPageTitle}
                  </h1>
                  <span className="hidden rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700 sm:inline-flex">
                    Illustrative Demo Data
                  </span>
                </div>
                <p className="hidden truncate text-xs text-slate-500 sm:block">
                  {state.customer.proposedCompany} · Order{' '}
                  <span className="font-mono font-medium text-slate-700">{state.orderId}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={resetDemoData}
                title="Reset all demo changes in LocalStorage"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Reset Demo</span>
              </button>

              {/* Notifications Dropdown */}
              <div className="relative" ref={notifRef}>
                <button
                  onClick={() => setNotifOpen((o) => !o)}
                  className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                  aria-label="Notifications"
                >
                  <Bell className="h-4 w-4" />
                  {unreadNotifCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
                      {unreadNotifCount}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-slate-200 bg-white shadow-lg ring-1 ring-slate-900/5"
                    >
                      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-slate-900">
                            Notifications
                          </span>
                          {unreadNotifCount > 0 && (
                            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700">
                              {unreadNotifCount} unread
                            </span>
                          )}
                        </div>
                        {unreadNotifCount > 0 && (
                          <button
                            onClick={markAllNotificationsRead}
                            className="text-xs font-medium text-blue-600 hover:text-blue-700"
                          >
                            Mark all read
                          </button>
                        )}
                      </div>
                      <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                        {state.notifications.length === 0 ? (
                          <div className="p-6 text-center text-xs text-slate-500">
                            You’re all caught up.
                          </div>
                        ) : (
                          state.notifications.map((notif) => (
                            <button
                              key={notif.id}
                              onClick={() => {
                                markNotificationRead(notif.id);
                                setNotifOpen(false);
                                navigate(notif.route);
                              }}
                              className={`flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-slate-50 ${
                                !notif.read ? 'bg-blue-50/40' : ''
                              }`}
                            >
                              <span
                                className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                                  notif.read ? 'bg-slate-300' : 'bg-blue-600'
                                }`}
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <p className="truncate text-xs font-semibold text-slate-900">
                                    {notif.title}
                                  </p>
                                  <span className="shrink-0 text-[10px] text-slate-400">
                                    {notif.time}
                                  </span>
                                </div>
                                <p className="mt-0.5 text-xs text-slate-600 line-clamp-2">
                                  {notif.message}
                                </p>
                              </div>
                            </button>
                          ))
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Customer Avatar Pill */}
              <div className="hidden items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 sm:flex">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B1F3A] text-[11px] font-semibold text-white">
                  RV
                </div>
                <span className="text-xs font-medium text-slate-700">
                  {state.customer.name}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>

        {/* Subtle Legal / Demo Footer */}
        <footer className="border-t border-slate-200 bg-white px-4 py-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>
              <strong>eSahayak Demo Workspace</strong> · Fictional customer data (Order{' '}
              <span className="font-mono">{state.orderId}</span>). Timelines and workflow steps
              are illustrative only and do not represent live regulatory filings.
            </p>
            <button
              onClick={() => navigate('/metrics')}
              className="font-medium text-blue-600 hover:text-blue-700"
            >
              View Success Metrics &amp; 4-Week Plan →
            </button>
          </div>
        </footer>
      </div>

      {/* Toast Stack */}
      <div className="fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-lg ring-1 ring-slate-900/5"
            >
              <div className="mt-0.5 shrink-0">
                {t.tone === 'success' ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : t.tone === 'warning' ? (
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                ) : (
                  <Info className="h-4 w-4 text-blue-600" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-900">{t.title}</p>
                {t.description && (
                  <p className="mt-0.5 text-xs text-slate-600">{t.description}</p>
                )}
              </div>
              <button
                onClick={() => dismissToast(t.id)}
                className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
