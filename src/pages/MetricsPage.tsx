import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  CalendarRange,
  CheckCircle2,
  Compass,
  Info,
  Target,
} from 'lucide-react';
import { FOUR_WEEK_PLAN, SUCCESS_METRICS } from '../data/metricsData';

const JOURNEY_STEPS = [
  'Order Placement',
  'Document Collection',
  'Verification',
  'Professional Review',
  'Application Preparation',
  'Government Filing',
  'Processing',
  'Completion',
];

export const MetricsPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Intro & Disclaimer Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              <Compass className="h-3.5 w-3.5" />
              <span>Product Thinking &amp; Measurement Framework</span>
            </span>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Customer Journey, Success Metrics &amp; 4-Week Plan
            </h2>
            <p className="max-w-3xl text-sm text-slate-600">
              Designed to eliminate the &ldquo;black box&rdquo; anxiety customers face after
              purchasing a company registration service by pairing clear stage ownership with
              actionable document guidance.
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>
            <strong>Note on Targets:</strong> The targets and benchmarks listed below are{' '}
            <strong>proposed product targets</strong> for evaluating this experience—not actual
            historical company performance metrics.
          </p>
        </div>

        {/* End-to-End Customer Journey Strip */}
        <div className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            End-to-End Customer Journey
          </h3>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {JOURNEY_STEPS.map((step, i) => (
              <React.Fragment key={step}>
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800">
                  {i + 1}. {step}
                </span>
                {i < JOURNEY_STEPS.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Three Success Metrics */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-blue-600" />
          <h3 className="font-display text-lg font-bold text-slate-900">
            Core Success Metrics (Proposed Targets)
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {SUCCESS_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-slate-900">
                    {metric.name}
                  </h4>
                  <Target className="h-4 w-4 text-blue-600" />
                </div>

                <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                    Formula
                  </span>
                  <p className="mt-1 font-mono text-xs text-slate-800">{metric.formula}</p>
                </div>

                <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3">
                  <span className="block text-[10px] font-semibold uppercase tracking-wide text-blue-700">
                    Proposed Target
                  </span>
                  <p className="mt-0.5 text-xs font-bold text-blue-950">
                    {metric.proposedTarget}
                  </p>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  {metric.rationale}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
                <strong className="text-slate-700">Instrumented Signal:</strong>{' '}
                {metric.trackingSignal}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Four-Week Measurement Plan */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
          <CalendarRange className="h-5 w-5 text-blue-600" />
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Four-Week Measurement &amp; Rollout Plan
            </h3>
            <p className="text-xs text-slate-500">
              Structured cadence from baseline instrumentation through post-launch impact comparison.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {FOUR_WEEK_PLAN.map((item) => (
            <div
              key={item.week}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-[#0B1F3A] px-2.5 py-0.5 text-xs font-bold text-white">
                  {item.week}
                </span>
                <span className="text-xs font-semibold text-blue-700">{item.phase}</span>
              </div>
              <p className="mt-3 text-xs font-semibold text-slate-900">{item.focus}</p>
              <ul className="mt-2.5 space-y-2">
                {item.activities.map((act, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};
