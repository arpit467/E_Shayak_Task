import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  Mail,
  MessageSquare,
  Phone,
  Search,
  Send,
  Ticket,
  UserCheck,
} from 'lucide-react';
import { useTracker } from '../context/TrackerContext';
import { FAQ_ITEMS } from '../data/metricsData';

export const SupportPage: React.FC = () => {
  const { state, submitSupportTicket } = useTracker();
  const navigate = useNavigate();

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqQuery, setFaqQuery] = useState('');

  // Support Query Form State
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Document Guidance');
  const [priority, setPriority] = useState<'Normal' | 'Urgent'>('Normal');
  const [contactPreference, setContactPreference] = useState<'Email' | 'Phone Callback'>('Email');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ subject?: string; message?: string }>({});
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const filteredFaqs = FAQ_ITEMS.filter(
    (item) =>
      item.q.toLowerCase().includes(faqQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(faqQuery.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { subject?: string; message?: string } = {};
    if (subject.trim().length < 5) {
      nextErrors.subject = 'Please enter a subject of at least 5 characters.';
    }
    if (message.trim().length < 12) {
      nextErrors.message = 'Please describe your question (at least 12 characters).';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    const created = submitSupportTicket({
      subject: subject.trim(),
      category,
      priority,
      contactPreference,
      message: message.trim(),
    });
    setSubmittedId(created.id);
    setSubject('');
    setMessage('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Top Grid: Assigned Professional + Contact Form */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Assigned Professional Details */}
        <section className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0B1F3A] text-sm font-bold text-white">
                PS
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {state.professional.name}
                  </h2>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 border border-emerald-200">
                    Assigned
                  </span>
                </div>
                <p className="text-xs text-slate-600">{state.professional.title}</p>
              </div>
            </div>

            <dl className="mt-4 space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-slate-500">
                  <UserCheck className="h-4 w-4 text-blue-600" />
                  <span>Credentials</span>
                </dt>
                <dd className="font-medium text-slate-900">{state.professional.credentials}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-slate-500">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span>Working Hours</span>
                </dt>
                <dd className="font-medium text-slate-900">{state.professional.availability}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-slate-500">
                  <Mail className="h-4 w-4 text-blue-600" />
                  <span>Advisor Email</span>
                </dt>
                <dd className="font-mono text-slate-700">{state.professional.email}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-slate-500">
                  <Phone className="h-4 w-4 text-blue-600" />
                  <span>Response SLA</span>
                </dt>
                <dd className="text-right font-medium text-slate-700">
                  {state.professional.responseSla}
                </dd>
              </div>
            </dl>

            <button
              onClick={() => navigate('/updates')}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Open Advisor Message Thread</span>
            </button>
          </div>

          {/* Ticket History */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900">
                <Ticket className="h-4 w-4 text-blue-600" />
                <span>Your Support Queries ({state.supportTickets.length})</span>
              </h3>
            </div>
            <div className="mt-3 space-y-3">
              {state.supportTickets.map((tkt) => (
                <div
                  key={tkt.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-blue-700">{tkt.id}</span>
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                      {tkt.status}
                    </span>
                  </div>
                  <p className="mt-1 font-semibold text-slate-900">{tkt.subject}</p>
                  <p className="mt-1 text-slate-600">{tkt.message}</p>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                    <span>
                      {tkt.category} · {tkt.contactPreference}
                    </span>
                    <span>{tkt.createdAt}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Support & Query Submission Form */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Contact Support &amp; Submit Query
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Need help with a document, timeline question, or company detail? Log a query directly
              against Order <span className="font-mono font-semibold">{state.orderId}</span>.
            </p>
          </div>

          {submittedId && (
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <p className="font-semibold">
                  Query {submittedId} submitted and assigned to {state.professional.name}.
                </p>
                <p className="mt-0.5 text-emerald-800">
                  Saved to your support ticket list and activity timeline (persisted in
                  LocalStorage).
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="support-subject" className="block text-xs font-semibold text-slate-700">
                Query Subject *
              </label>
              <input
                id="support-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                }}
                placeholder="e.g., Clarification on Registered Office Utility Bill requirement"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              {errors.subject && <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                >
                  <option>Document Guidance</option>
                  <option>Stage &amp; Timeline</option>
                  <option>Company Name / Capital</option>
                  <option>Billing &amp; Order Info</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as 'Normal' | 'Urgent')}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                >
                  <option value="Normal">Normal</option>
                  <option value="Urgent">Urgent (Blocking Filing)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Preferred Reply
                </label>
                <select
                  value={contactPreference}
                  onChange={(e) =>
                    setContactPreference(e.target.value as 'Email' | 'Phone Callback')
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                >
                  <option value="Email">Email</option>
                  <option value="Phone Callback">Phone Callback</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="support-message" className="block text-xs font-semibold text-slate-700">
                Message / Details *
              </label>
              <textarea
                id="support-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Share details so Priya Sharma can respond quickly without back-and-forth..."
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-[11px] text-slate-400">
                Demo form — queries save locally in your browser.
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#132D52]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Submit Query</span>
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* FAQ Accordion Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="h-5 w-5 text-blue-600" />
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Frequently Asked Questions
              </h3>
              <p className="text-xs text-slate-500">
                Plain-language answers on tracking stages, documents, and advisor communication.
              </p>
            </div>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={faqQuery}
              onChange={(e) => setFaqQuery(e.target.value)}
              placeholder="Search FAQs..."
              className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-xs focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 divide-y divide-slate-100">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="py-3">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm font-semibold text-slate-900">{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
};
