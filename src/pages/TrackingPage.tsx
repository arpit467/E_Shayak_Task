import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FastForward,
  FileCheck2,
  HelpCircle,
  Info,
  RotateCcw,
  User,
} from 'lucide-react';
import { useTracker } from '../context/TrackerContext';
import { StageStatusBadge } from '../components/StatusBadge';

export const TrackingPage: React.FC = () => {
  const { state, advanceDemoStage, resetDemoData } = useTracker();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const currentStage =
    state.stages.find((s) => s.status === 'current') ?? state.stages[state.stages.length - 1];

  const paramStep = Number(searchParams.get('stage'));
  const initialParam = paramStep >= 1 && paramStep <= 8 ? paramStep : null;
  const [manualStep, setManualStep] = useState<number | null>(initialParam);

  const selectedStep = manualStep ?? currentStage.stepNumber;

  const selectedStage =
    state.stages.find((s) => s.stepNumber === selectedStep) ?? currentStage;

  const pendingActions = state.actions.filter((a) => a.status === 'pending');
  const docBlockers = state.documents.filter(
    (d) => d.status === 'Required' || d.status === 'Changes Required'
  );
  const completedCount = state.stages.filter((s) => s.status === 'completed').length;
  const isAllCompleted = completedCount === state.stages.length;

  // Dynamic "What's happening now?" clarity blocks
  const whatsHappeningHeadline = isAllCompleted
    ? 'Your Private Limited Company registration journey is marked completed in this demo.'
    : currentStage.stepNumber === 3
      ? docBlockers.length > 0
        ? 'Your documents are currently being reviewed by our assigned professional.'
        : 'All required documents are uploaded and undergoing final verification by Priya Sharma.'
      : currentStage.plainEnglishSummary;

  const whatHasHappened = isAllCompleted
    ? 'All 8 stages—from Order Placement and Document Verification through Government Filing and Registration Completion—are finalized.'
    : `Order ${state.orderId} is active (${completedCount} of ${state.stages.length} stages completed). ${
        state.documents.filter((d) => d.status === 'Verified').length
      } documents are already Verified by Priya Sharma.`;

  const whatHappensNext = isAllCompleted
    ? 'Your incorporation dossier and document archive remain accessible in your Document Centre anytime.'
    : currentStage.stepNumber === 3
      ? 'Once your utility bill replacement, Property Owner NOC, and business details are verified, your order moves to Stage 4: Professional Review before drafting begins.'
      : `After Stage ${currentStage.stepNumber} (${currentStage.title}) finishes, Priya Sharma will transition your order to Stage ${
          currentStage.stepNumber + 1
        }: ${state.stages[currentStage.stepNumber]?.title}.`;

  const customerActionRequired = !isAllCompleted && (pendingActions.length > 0 || docBlockers.length > 0);

  const hasDelayRisk = !isAllCompleted && docBlockers.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Prominent "What's happening now?" Clarity Hero */}
      <section className="rounded-2xl border border-blue-200 bg-white p-6 shadow-xs ring-1 ring-blue-500/10">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-start">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A] px-3 py-1 text-xs font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
              <span>What&apos;s happening now?</span>
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
              {whatsHappeningHeadline}
            </h2>
            <p className="text-sm text-slate-600">
              Current Stage:{' '}
              <span className="font-semibold text-slate-900">
                Stage {currentStage.stepNumber} — {currentStage.title}
              </span>{' '}
              · Responsible:{' '}
              <span className="font-medium text-slate-800">{currentStage.responsiblePerson}</span> ·
              Overall Progress:{' '}
              <span className="font-semibold tabular-nums text-blue-700">
                {state.progressPercent}% (illustrative)
              </span>
            </p>
          </div>

          {/* Demo Stage Preview Controls */}
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
            <span className="px-1.5 text-[11px] font-medium text-slate-500">
              Demo Simulator:
            </span>
            <button
              onClick={() => {
                setManualStep(null);
                advanceDemoStage();
              }}
              disabled={isAllCompleted}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FastForward className="h-3.5 w-3.5" />
              <span>{isAllCompleted ? 'All 8 Stages Complete' : 'Simulate Next Stage'}</span>
            </button>
            <button
              onClick={() => {
                setManualStep(null);
                resetDemoData();
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* 4 Explicit Transparency Blocks */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {/* 1. What has happened? */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>What has happened?</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">{whatHasHappened}</p>
          </div>

          {/* 2. What happens next? */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <ArrowRight className="h-4 w-4 text-blue-600" />
              <span>What happens next?</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">{whatHappensNext}</p>
          </div>

          {/* 3. Is customer action required? */}
          <div
            className={`rounded-xl border p-4 ${
              customerActionRequired
                ? 'border-amber-200 bg-amber-50/70'
                : 'border-emerald-200 bg-emerald-50/60'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-700">
                <HelpCircle className="h-4 w-4 text-amber-600" />
                <span>Is customer action required?</span>
              </span>
            </div>
            <p className="mt-2 text-sm font-bold text-slate-900">
              {customerActionRequired
                ? `Yes — ${pendingActions.length} action${pendingActions.length === 1 ? '' : 's'} pending`
                : 'No action required right now'}
            </p>
            <p className="mt-1 text-xs text-slate-700">
              {customerActionRequired
                ? docBlockers.length > 0
                  ? `${docBlockers.length} document item(s) and ${pendingActions.length} checklist task(s) need your input.`
                  : `${pendingActions.length} quick confirmation task(s) awaiting your review.`
                : 'Your checklist is clear while our team handles this stage.'}
            </p>
            {customerActionRequired && (
              <button
                onClick={() => navigate(docBlockers.length > 0 ? '/documents' : '/actions')}
                className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
              >
                <span>{docBlockers.length > 0 ? 'Resolve in Document Centre' : 'Open Pending Actions'}</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            )}
          </div>

          {/* 4. Are there any delays? */}
          <div
            className={`rounded-xl border p-4 ${
              hasDelayRisk
                ? 'border-rose-200 bg-rose-50/60'
                : 'border-slate-200 bg-slate-50/70'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-700">
              {hasDelayRisk ? (
                <AlertTriangle className="h-4 w-4 text-rose-600" />
              ) : (
                <Clock className="h-4 w-4 text-emerald-600" />
              )}
              <span>Are there any delays?</span>
            </div>
            <p className="mt-2 text-sm font-bold text-slate-900">
              {hasDelayRisk ? 'Hold Risk (1–2 Days)' : 'No Active Delays'}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              {hasDelayRisk
                ? 'Stage 4 cannot begin until the outdated Registered Office Utility Bill is replaced and Property Owner NOC is uploaded.'
                : `Running within expected illustrative schedule (${state.estimatedCompletion}).`}
            </p>
          </div>
        </div>
      </section>

      {/* Main Interactive Timeline + Stage Detail Inspector */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive 8-Stage Vertical Timeline */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                8-Stage Registration Timeline
              </h3>
              <p className="text-xs text-slate-500">
                Every stage shows ownership, timestamp, plain-English description, and updates.
              </p>
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
              {completedCount}/8 Completed
            </span>
          </div>

          <div className="relative space-y-4">
            {state.stages.map((stage, idx) => {
              const isSelected = stage.stepNumber === selectedStep;
              const isLast = idx === state.stages.length - 1;

              return (
                <div key={stage.id} className="relative flex gap-4">
                  {/* Vertical Connector */}
                  {!isLast && (
                    <div
                      className={`absolute left-[15px] top-9 bottom-[-16px] w-0.5 ${
                        stage.status === 'completed' ? 'bg-emerald-300' : 'bg-slate-200'
                      }`}
                    />
                  )}

                  {/* Step Indicator Node */}
                  <div className="relative z-10 mt-1 shrink-0">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-bold transition ${
                        stage.status === 'completed'
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : stage.status === 'current'
                            ? 'border-blue-600 bg-blue-600 text-white ring-4 ring-blue-100'
                            : 'border-slate-300 bg-white text-slate-500'
                      }`}
                    >
                      {stage.status === 'completed' ? '✓' : stage.stepNumber}
                    </div>
                  </div>

                  {/* Stage Card */}
                  <button
                    onClick={() => setManualStep(stage.stepNumber)}
                    className={`w-full rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50/40 shadow-xs ring-1 ring-blue-500/20'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-bold text-slate-900">
                          {stage.stepNumber}. {stage.title}
                        </span>
                      </div>
                      <StageStatusBadge status={stage.status} />
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {stage.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        {stage.timestamp}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3.5 w-3.5 text-slate-400" />
                        <strong className="font-medium text-slate-700">
                          {stage.responsiblePerson}
                        </strong>
                      </span>
                      <span className="text-blue-600 font-medium">
                        {stage.updates.length} update{stage.updates.length === 1 ? '' : 's'}
                      </span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right: Selected Stage Inspector Panel */}
        <aside className="lg:col-span-5">
          <div className="sticky top-22 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-blue-700">
                  STAGE {selectedStage.stepNumber} OF 8
                </span>
                <StageStatusBadge status={selectedStage.status} />
              </div>

              <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                {selectedStage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {selectedStage.plainEnglishSummary}
              </p>

              <dl className="mt-5 space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs">
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-slate-500">Timestamp / Window</dt>
                  <dd className="text-right font-medium text-slate-900">
                    {selectedStage.timestamp}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-slate-500">Responsible Person</dt>
                  <dd className="text-right font-medium text-slate-900">
                    {selectedStage.responsiblePerson}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-slate-500">Ownership Role</dt>
                  <dd className="text-right text-slate-700">{selectedStage.responsibleRole}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-slate-500">Expected Duration</dt>
                  <dd className="text-right text-slate-700">{selectedStage.estimatedDuration}</dd>
                </div>
              </dl>

              {/* Stage-Specific Relevant Updates */}
              <div className="mt-5">
                <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <FileCheck2 className="h-3.5 w-3.5 text-blue-600" />
                  <span>Relevant Stage Updates</span>
                </h4>
                <div className="mt-3 space-y-2.5">
                  {selectedStage.updates.map((note) => (
                    <div
                      key={note.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/60 p-3"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-semibold text-slate-800">{note.author}</span>
                        <span className="text-slate-400">{note.time}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{note.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contextual Action CTA */}
              {selectedStage.stepNumber === 3 && customerActionRequired && (
                <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                  <p className="text-xs font-semibold text-amber-900">
                    Clear Stage 3 Blockers
                  </p>
                  <p className="mt-1 text-xs text-amber-800">
                    Replace the outdated Utility Bill and upload Property Owner NOC to unlock Stage 4.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      onClick={() => navigate('/documents')}
                      className="rounded-lg bg-amber-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-800"
                    >
                      Go to Document Centre
                    </button>
                    <button
                      onClick={() => navigate('/actions')}
                      className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                    >
                      View Pending Actions
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Illustrative Timeline Disclaimer */}
            <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-500">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
              <p>
                <strong>Illustrative Workflow Notice:</strong> Stage durations and estimated dates
                are illustrative demonstration examples and do not represent guaranteed statutory
                or government processing timelines.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </motion.div>
  );
};
