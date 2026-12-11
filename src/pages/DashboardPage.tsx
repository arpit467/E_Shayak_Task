import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileWarning,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCheck,
  AlertCircle,
} from 'lucide-react';
import { useTracker } from '../context/TrackerContext';
import { DocumentStatusBadge, PriorityBadge, StageStatusBadge } from '../components/StatusBadge';

export const DashboardPage: React.FC = () => {
  const { state } = useTracker();
  const navigate = useNavigate();

  const currentStage =
    state.stages.find((s) => s.status === 'current') ?? state.stages[state.stages.length - 1];
  const pendingActions = state.actions.filter((a) => a.status === 'pending');
  const docIssues = state.documents.filter(
    (d) => d.status === 'Required' || d.status === 'Changes Required'
  );
  const recentUpdates = state.updates.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Hero Greeting & Order Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{state.serviceName}</span>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Good morning, {state.customer.firstName}!
            </h2>
            <p className="max-w-2xl text-sm text-slate-600">
              Here is a live summary of your incorporation journey for{' '}
              <span className="font-medium text-slate-900">{state.customer.proposedCompany}</span>.
              Track every stage, review advisor notes, and clear pending actions below.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row lg:flex-col lg:items-end">
            <button
              onClick={() => navigate('/tracking')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#132D52]"
            >
              <span>Open Registration Tracker</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <span className="text-xs text-slate-500">
              Order ID:{' '}
              <span className="font-mono font-semibold text-slate-800">{state.orderId}</span>
            </span>
          </div>
        </div>

        {/* 4 Key Summary Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {/* Overall Progress */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Overall Progress</span>
              <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-semibold text-blue-800">
                Illustrative
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold tabular-nums text-slate-900">
                {state.progressPercent}%
              </span>
              <span className="text-xs text-slate-500">(illustrative)</span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${state.progressPercent}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="h-full rounded-full bg-blue-600"
              />
            </div>
            <p className="mt-2 text-xs text-slate-600">
              Stage {currentStage.stepNumber} of {state.stages.length}
            </p>
          </div>

          {/* Current Stage */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Current Stage</span>
              <StageStatusBadge status={currentStage.status} />
            </div>
            <p className="mt-2 font-display text-base font-bold text-slate-900">
              {currentStage.stepNumber}. {currentStage.title}
            </p>
            <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">
              {currentStage.plainEnglishSummary}
            </p>
          </div>

          {/* Assigned Professional */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Assigned Professional</span>
              <UserCheck className="h-4 w-4 text-blue-600" />
            </div>
            <p className="mt-2 font-display text-base font-bold text-slate-900">
              {state.professional.name}
            </p>
            <p className="text-xs text-slate-600">{state.professional.title}</p>
            <button
              onClick={() => navigate('/updates')}
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              <span>Message {state.professional.name.split(' ')[0]}</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          {/* Estimated Completion */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Estimated Completion</span>
              <CalendarClock className="h-4 w-4 text-slate-500" />
            </div>
            <p className="mt-2 font-display text-base font-bold text-slate-900">
              {state.estimatedCompletion}
            </p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
              Clearly an illustrative estimate — subject to document clearance &amp; external review.
            </p>
          </div>
        </div>
      </section>

      {/* Compact Interactive Milestone Strip */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Registration Journey Snapshot
            </h3>
            <p className="text-xs text-slate-500">
              Click any stage or open the full tracker for detailed status &amp; ownership.
            </p>
          </div>
          <button
            onClick={() => navigate('/tracking')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            View Detailed Timeline →
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          {state.stages.map((stage) => {
            const isCompleted = stage.status === 'completed';
            const isCurrent = stage.status === 'current';
            return (
              <button
                key={stage.id}
                onClick={() => navigate(`/tracking?stage=${stage.stepNumber}`)}
                className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
                  isCurrent
                    ? 'border-blue-500 bg-blue-50/70 ring-1 ring-blue-500/20'
                    : isCompleted
                      ? 'border-emerald-200 bg-emerald-50/50 hover:border-emerald-300'
                      : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                      isCompleted
                        ? 'bg-emerald-600 text-white'
                        : isCurrent
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {isCompleted ? '✓' : stage.stepNumber}
                  </span>
                  {isCurrent && (
                    <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                  )}
                </div>
                <span className="mt-2 text-xs font-semibold text-slate-900 leading-tight">
                  {stage.shortTitle}
                </span>
                <span className="mt-0.5 text-[10px] text-slate-500 capitalize">
                  {stage.status === 'current' ? 'In Progress' : stage.status}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Two-Column Grid: Pending Actions & Recent Updates */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Pending Actions */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                <AlertCircle className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Pending Actions ({pendingActions.length})
                </h3>
                <p className="text-xs text-slate-500">
                  Complete these items to keep your Stage 3 review moving smoothly
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/actions')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              Manage All →
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {pendingActions.length === 0 ? (
              <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-emerald-800">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <p className="text-sm font-semibold">All customer actions completed</p>
                  <p className="text-xs text-emerald-700">
                    Nothing is pending on your end right now. Priya Sharma is handling the next step.
                  </p>
                </div>
              </div>
            ) : (
              pendingActions.map((action) => (
                <div
                  key={action.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4 transition hover:border-blue-200 hover:bg-white sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <PriorityBadge priority={action.priority} />
                      <span className="text-[11px] font-medium text-slate-500">
                        {action.dueLabel}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{action.title}</p>
                    <p className="text-xs text-slate-600">{action.description}</p>
                  </div>
                  <button
                    onClick={() => navigate(action.targetRoute)}
                    className="shrink-0 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                  >
                    {action.ctaLabel}
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Document Attention Quick Strip */}
          {docIssues.length > 0 && (
            <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-2.5">
                <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>
                  <p className="text-xs font-semibold text-amber-900">
                    {docIssues.length} document{docIssues.length > 1 ? 's' : ''} require your upload
                    or replacement
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {docIssues.map((d) => (
                      <DocumentStatusBadge key={d.id} status={d.status} />
                    ))}
                  </div>
                </div>
              </div>
              <button
                onClick={() => navigate('/documents')}
                className="shrink-0 rounded-lg bg-amber-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-800"
              >
                Fix in Document Centre
              </button>
            </div>
          )}
        </section>

        {/* Recent Updates + Customer Info */}
        <div className="space-y-6 lg:col-span-5">
          {/* Recent Updates */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Recent Updates
                </h3>
                <p className="text-xs text-slate-500">Latest notes from your advisor &amp; order</p>
              </div>
              <button
                onClick={() => navigate('/updates')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                Full Feed →
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {recentUpdates.map((upd) => (
                <div key={upd.id} className="relative pl-4 border-l-2 border-slate-200">
                  <span className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-blue-600" />
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-900">{upd.title}</p>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600 line-clamp-2">{upd.message}</p>
                  <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-400">
                    <span className="font-medium text-slate-500">{upd.author}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {upd.timestamp}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Customer Information Card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Customer &amp; Order Profile (Demo)
              </h3>
              <ShieldCheck className="h-4 w-4 text-blue-600" />
            </div>
            <dl className="mt-3 space-y-2.5 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Applicant Name</dt>
                <dd className="font-medium text-slate-900">{state.customer.name}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Order ID</dt>
                <dd className="font-mono font-semibold text-slate-900">{state.orderId}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Service</dt>
                <dd className="text-right font-medium text-slate-900">{state.serviceName}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1 text-slate-500">
                  <Mail className="h-3.5 w-3.5" /> Email
                </dt>
                <dd className="font-medium text-slate-700">{state.customer.email}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1 text-slate-500">
                  <Phone className="h-3.5 w-3.5" /> Phone
                </dt>
                <dd className="font-medium text-slate-700">{state.customer.phone}</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </motion.div>
  );
};
