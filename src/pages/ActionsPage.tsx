import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileUp,
  MessageCircleQuestion,
  X,
} from 'lucide-react';
import { useTracker } from '../context/TrackerContext';
import type { ActionCategory, PendingAction } from '../types/tracker';
import { PriorityBadge } from '../components/StatusBadge';

export const ActionsPage: React.FC = () => {
  const { state, completeAction } = useTracker();
  const navigate = useNavigate();

  const [activeModal, setActiveModal] = useState<'query' | 'business_info' | 'review' | null>(
    null
  );
  const [dinChoice, setDinChoice] = useState<'fresh' | 'existing'>('fresh');
  const [queryNote, setQueryNote] = useState('');
  const [queryError, setQueryError] = useState('');

  // Business Info Verification Form State
  const [primaryName, setPrimaryName] = useState(state.businessInfo.proposedNamePrimary);
  const [backupName, setBackupName] = useState(state.businessInfo.proposedNameBackup);
  const [activitySummary, setActivitySummary] = useState(state.businessInfo.nicActivitySummary);
  const [bizError, setBizError] = useState('');

  // Review Application Checkbox State
  const [reviewConfirmed, setReviewConfirmed] = useState(false);
  const [reviewError, setReviewError] = useState('');

  const pending = state.actions.filter((a) => a.status === 'pending');
  const completed = state.actions.filter((a) => a.status === 'completed');

  const categoryIcon = (cat: ActionCategory) => {
    switch (cat) {
      case 'document':
        return <FileUp className="h-5 w-5 text-amber-700" />;
      case 'business_info':
        return <Building2 className="h-5 w-5 text-blue-700" />;
      case 'query':
        return <MessageCircleQuestion className="h-5 w-5 text-indigo-700" />;
      case 'review':
        return <ClipboardCheck className="h-5 w-5 text-emerald-700" />;
    }
  };

  const handleActionTrigger = (action: PendingAction) => {
    if (action.category === 'document') {
      navigate('/documents');
      return;
    }
    if (action.category === 'query') {
      setQueryError('');
      setActiveModal('query');
      return;
    }
    if (action.category === 'business_info') {
      setPrimaryName(state.businessInfo.proposedNamePrimary);
      setBackupName(state.businessInfo.proposedNameBackup);
      setActivitySummary(state.businessInfo.nicActivitySummary);
      setBizError('');
      setActiveModal('business_info');
      return;
    }
    if (action.category === 'review') {
      setReviewConfirmed(false);
      setReviewError('');
      setActiveModal('review');
    }
  };

  const submitQueryResponse = (e: React.FormEvent) => {
    e.preventDefault();
    if (dinChoice === 'existing' && queryNote.trim().length < 4) {
      setQueryError('Please enter the existing DIN or brief clarification.');
      return;
    }
    const answerText =
      dinChoice === 'fresh'
        ? 'Confirmed Director 2 (Ananya Verma) requires a fresh DIN allocation in the illustrative filing.'
        : `Confirmed Director 2 (Ananya Verma) holds an existing DIN: ${queryNote.trim()}.`;

    completeAction('act-2', answerText, { dinQueryAnswer: answerText });
    setActiveModal(null);
  };

  const submitBusinessVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (primaryName.trim().length < 5 || activitySummary.trim().length < 10) {
      setBizError('Please ensure proposed company name and business activity summary are filled.');
      return;
    }
    completeAction(
      'act-3',
      `Verified proposed names (${primaryName.trim()}) and business activity summary.`,
      {
        proposedNamePrimary: primaryName.trim(),
        proposedNameBackup: backupName.trim(),
        nicActivitySummary: activitySummary.trim(),
        verifiedByCustomer: true,
      }
    );
    setActiveModal(null);
  };

  const submitApplicationReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewConfirmed) {
      setReviewError('Please check the confirmation box before submitting.');
      return;
    }
    completeAction(
      'act-4',
      'Confirmed preliminary founder, registered city, and capital summary details.',
      { applicationReviewedByCustomer: true }
    );
    setActiveModal(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Pending Customer Actions
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Every task here has a direct impact on moving Order{' '}
              <span className="font-mono font-semibold text-slate-800">{state.orderId}</span> from
              Document Verification to Professional Review.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-center">
              <span className="block text-[11px] text-slate-500">Remaining</span>
              <span className="font-display text-lg font-bold tabular-nums text-slate-900">
                {pending.length}
              </span>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-center">
              <span className="block text-[11px] text-emerald-700">Completed</span>
              <span className="font-display text-lg font-bold tabular-nums text-emerald-800">
                {completed.length}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Pending Tasks List */}
      <section className="space-y-4">
        <h3 className="font-display text-base font-bold text-slate-900">
          Action Required ({pending.length})
        </h3>

        {pending.length === 0 ? (
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
              <div>
                <h4 className="font-display text-base font-bold text-emerald-950">
                  All Pending Actions Resolved!
                </h4>
                <p className="mt-0.5 text-xs text-emerald-800">
                  Great job — you have cleared every customer task. Check the Registration Tracker
                  to preview the upcoming Professional Review stage.
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/tracking')}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              <span>View Tracker</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {pending.map((action) => (
              <div
                key={action.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-200"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
                      {categoryIcon(action.category)}
                    </div>
                    <PriorityBadge priority={action.priority} />
                  </div>
                  <h4 className="mt-4 font-display text-base font-bold text-slate-900">
                    {action.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {action.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="text-[11px] font-medium text-slate-500">
                    {action.dueLabel}
                  </span>
                  <button
                    onClick={() => handleActionTrigger(action)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#132D52]"
                  >
                    <span>{action.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Completed Tasks Section */}
      {completed.length > 0 && (
        <section className="space-y-3">
          <h3 className="font-display text-base font-bold text-slate-900">
            Completed Actions ({completed.length})
          </h3>
          <div className="space-y-3">
            {completed.map((action) => (
              <div
                key={action.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{action.title}</p>
                    <p className="mt-0.5 text-xs text-slate-600">{action.resolutionSummary}</p>
                  </div>
                </div>
                <span className="shrink-0 text-[11px] font-medium text-emerald-700">
                  Completed {action.completedAt}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Interactive Modals */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              className="relative z-10 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            >
              {/* Modal 1: Respond to DIN Query */}
              {activeModal === 'query' && (
                <form onSubmit={submitQueryResponse} className="space-y-4">
                  <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">
                        Advisor Query · Priya Sharma
                      </span>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        Director 2 DIN Status Confirmation
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-600">
                    Does proposed Director 2 (<strong>Ananya Verma</strong>) already hold an
                    existing Director Identification Number (DIN), or should we prepare a fresh
                    allocation request?
                  </p>

                  <div className="space-y-2">
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3 hover:bg-slate-50">
                      <input
                        type="radio"
                        name="dinChoice"
                        checked={dinChoice === 'fresh'}
                        onChange={() => {
                          setDinChoice('fresh');
                          setQueryError('');
                        }}
                        className="mt-1"
                      />
                      <div>
                        <span className="block text-xs font-semibold text-slate-900">
                          No existing DIN — Include fresh DIN allocation
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Standard option for first-time company directors.
                        </span>
                      </div>
                    </label>

                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3 hover:bg-slate-50">
                      <input
                        type="radio"
                        name="dinChoice"
                        checked={dinChoice === 'existing'}
                        onChange={() => setDinChoice('existing')}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <span className="block text-xs font-semibold text-slate-900">
                          Yes, holds an existing DIN
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Provide illustrative reference or clarification below.
                        </span>
                      </div>
                    </label>
                  </div>

                  {dinChoice === 'existing' && (
                    <div>
                      <input
                        type="text"
                        value={queryNote}
                        onChange={(e) => {
                          setQueryNote(e.target.value);
                          setQueryError('');
                        }}
                        placeholder="Enter 8-digit demo DIN or note (e.g., 09876543 - Demo)"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  )}

                  {queryError && <p className="text-xs text-rose-600">{queryError}</p>}

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132D52]"
                    >
                      Submit Response
                    </button>
                  </div>
                </form>
              )}

              {/* Modal 2: Verify Business Information */}
              {activeModal === 'business_info' && (
                <form onSubmit={submitBusinessVerification} className="space-y-4">
                  <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">
                        Business Verification
                      </span>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        Verify Company &amp; Capital Details
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        Primary Proposed Company Name
                      </label>
                      <input
                        type="text"
                        value={primaryName}
                        onChange={(e) => {
                          setPrimaryName(e.target.value);
                          setBizError('');
                        }}
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        Backup Proposed Name
                      </label>
                      <input
                        type="text"
                        value={backupName}
                        onChange={(e) => setBackupName(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        Business Activity Summary
                      </label>
                      <textarea
                        rows={2}
                        value={activitySummary}
                        onChange={(e) => {
                          setActivitySummary(e.target.value);
                          setBizError('');
                        }}
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                      <div>
                        <span className="text-slate-500">Authorized Capital</span>
                        <p className="font-semibold text-slate-900">
                          {state.businessInfo.authorizedCapital}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500">Paid-Up Split</span>
                        <p className="font-semibold text-slate-900">
                          {state.businessInfo.paidUpCapital}
                        </p>
                      </div>
                    </div>
                  </div>

                  {bizError && <p className="text-xs text-rose-600">{bizError}</p>}

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132D52]"
                    >
                      Confirm &amp; Verify Info
                    </button>
                  </div>
                </form>
              )}

              {/* Modal 3: Review Application Details */}
              {activeModal === 'review' && (
                <form onSubmit={submitApplicationReview} className="space-y-4">
                  <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">
                        Pre-Drafting Check
                      </span>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        Review Preliminary Application Sheet
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <dl className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Order ID</dt>
                      <dd className="font-mono font-semibold text-slate-900">{state.orderId}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Primary Name</dt>
                      <dd className="text-right font-medium text-slate-900">
                        {state.businessInfo.proposedNamePrimary}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Proposed Directors</dt>
                      <dd className="font-medium text-slate-900">
                        Rahul Verma &amp; Ananya Verma ({state.businessInfo.directorsCount})
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Registered Office City</dt>
                      <dd className="font-medium text-slate-900">
                        {state.businessInfo.registeredCity}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Assigned Advisor</dt>
                      <dd className="font-medium text-slate-900">{state.professional.name}</dd>
                    </div>
                  </dl>

                  <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 p-3 text-xs text-slate-700">
                    <input
                      type="checkbox"
                      checked={reviewConfirmed}
                      onChange={(e) => {
                        setReviewConfirmed(e.target.checked);
                        setReviewError('');
                      }}
                      className="mt-0.5"
                    />
                    <span>
                      I have reviewed the preliminary demo summary details above and confirm they
                      are accurate for Stage 4 drafting preparation.
                    </span>
                  </label>

                  {reviewError && <p className="text-xs text-rose-600">{reviewError}</p>}

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132D52]"
                    >
                      Approve Summary
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
