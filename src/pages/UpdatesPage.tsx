import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  FileCheck,
  MessageSquare,
  Send,
  Sparkles,
  UserCheck,
  PackageCheck,
} from 'lucide-react';
import { useTracker } from '../context/TrackerContext';
import type { UpdateCategory } from '../types/tracker';

type FilterType = 'all' | UpdateCategory;

export const UpdatesPage: React.FC = () => {
  const { state, sendCustomerMessage, markUpdatesRead } = useTracker();
  const [filter, setFilter] = useState<FilterType>('all');
  const [messageText, setMessageText] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    markUpdatesRead();
  }, [markUpdatesRead]);

  const filteredUpdates = state.updates.filter((u) =>
    filter === 'all' ? true : u.category === filter
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageText.trim().length < 3) {
      setFormError('Please enter a message of at least 3 characters.');
      return;
    }
    setFormError('');
    sendCustomerMessage(messageText);
    setMessageText('');
  };

  const quickReplies = [
    'Hi Priya, I am uploading the updated utility bill and NOC today.',
    'Ananya Verma does not hold an existing DIN — please include a fresh DIN request.',
    'Could you confirm if our Stage 4 review will begin as soon as the NOC is uploaded?',
  ];

  const categoryIcon = (cat: UpdateCategory) => {
    switch (cat) {
      case 'professional':
        return <UserCheck className="h-4 w-4 text-blue-600" />;
      case 'document':
        return <FileCheck className="h-4 w-4 text-amber-600" />;
      case 'order':
        return <PackageCheck className="h-4 w-4 text-emerald-600" />;
      case 'customer':
        return <MessageSquare className="h-4 w-4 text-indigo-600" />;
    }
  };

  const categoryLabel = (cat: UpdateCategory) => {
    switch (cat) {
      case 'professional':
        return 'Advisor Update';
      case 'document':
        return 'Document Update';
      case 'order':
        return 'Order Milestone';
      case 'customer':
        return 'Your Message';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="grid grid-cols-1 gap-6 lg:grid-cols-12"
    >
      {/* Left: Activity Timeline */}
      <div className="space-y-4 lg:col-span-8">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Professional Updates &amp; Activity Feed
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Chronological updates from {state.professional.name}, document checks, and order
                milestones for {state.orderId}.
              </p>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              {state.updates.length} Total Events
            </span>
          </div>

          {/* Filter Pills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'All Updates' },
                { id: 'professional', label: 'Advisor Notes' },
                { id: 'document', label: 'Document Checks' },
                { id: 'order', label: 'Order Milestones' },
                { id: 'customer', label: 'My Messages' },
              ] as { id: FilterType; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  filter === tab.id
                    ? 'bg-[#0B1F3A] text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Feed Items */}
          <div className="mt-6 space-y-4">
            {filteredUpdates.map((upd) => (
              <div
                key={upd.id}
                className={`rounded-xl border p-4 transition ${
                  upd.category === 'customer'
                    ? 'border-blue-200 bg-blue-50/40'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100">
                      {categoryIcon(upd.category)}
                    </div>
                    <span className="text-xs font-semibold text-slate-700">
                      {categoryLabel(upd.category)}
                    </span>
                    {upd.stageRef && (
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                        {upd.stageRef}
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                    <Clock className="h-3 w-3" />
                    {upd.timestamp}
                  </span>
                </div>

                <h3 className="mt-2.5 text-sm font-bold text-slate-900">{upd.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{upd.message}</p>

                <div className="mt-2.5 flex items-center gap-2 text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-700">{upd.author}</span>
                  <span>·</span>
                  <span>{upd.authorRole}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Right: Simulated Customer Messaging Composer */}
      <aside className="lg:col-span-4">
        <div className="sticky top-22 space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1F3A] text-xs font-bold text-white">
                PS
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Message {state.professional.name}
                </h3>
                <p className="text-[11px] text-slate-500">{state.professional.responseSla}</p>
              </div>
            </div>

            <form onSubmit={handleSend} className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="advisor-message"
                  className="block text-xs font-medium text-slate-700"
                >
                  Send a note or answer a query
                </label>
                <textarea
                  id="advisor-message"
                  rows={4}
                  value={messageText}
                  onChange={(e) => {
                    setMessageText(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="Write a message to Priya Sharma about your documents or company details..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                {formError && <p className="mt-1 text-xs text-rose-600">{formError}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Message (Simulated)</span>
              </button>
            </form>

            {/* Quick Reply Suggestions */}
            <div className="mt-4 border-t border-slate-100 pt-4">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                <span>Quick Demo Replies</span>
              </p>
              <div className="mt-2 space-y-1.5">
                {quickReplies.map((q, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setMessageText(q)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-left text-[11px] text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/40"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>
      </aside>
    </motion.div>
  );
};
