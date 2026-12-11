import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileWarning,
  Loader2,
  UploadCloud,
} from 'lucide-react';
import type { DocumentStatus, StageStatus } from '../types/tracker';

export const DocumentStatusBadge: React.FC<{ status: DocumentStatus }> = ({ status }) => {
  const styles: Record<
    DocumentStatus,
    { bg: string; text: string; border: string; icon: React.ReactNode }
  > = {
    Verified: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      icon: <CheckCircle2 className="h-3.5 w-3.5" />,
    },
    'Under Review': {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
      icon: <Loader2 className="h-3.5 w-3.5" />,
    },
    Uploaded: {
      bg: 'bg-indigo-50',
      text: 'text-indigo-700',
      border: 'border-indigo-200',
      icon: <UploadCloud className="h-3.5 w-3.5" />,
    },
    'Changes Required': {
      bg: 'bg-amber-50',
      text: 'text-amber-800',
      border: 'border-amber-200',
      icon: <AlertTriangle className="h-3.5 w-3.5" />,
    },
    Required: {
      bg: 'bg-rose-50',
      text: 'text-rose-700',
      border: 'border-rose-200',
      icon: <FileWarning className="h-3.5 w-3.5" />,
    },
  };

  const current = styles[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${current.bg} ${current.text} ${current.border}`}
    >
      {current.icon}
      {status}
    </span>
  );
};

export const StageStatusBadge: React.FC<{ status: StageStatus }> = ({ status }) => {
  if (status === 'completed') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Completed
      </span>
    );
  }
  if (status === 'current') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
        <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
        In Progress
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
      <Clock className="h-3.5 w-3.5" />
      Upcoming
    </span>
  );
};

export const PriorityBadge: React.FC<{ priority: 'High' | 'Medium' | 'Normal' }> = ({
  priority,
}) => {
  const map = {
    High: 'bg-rose-50 text-rose-700 border-rose-200',
    Medium: 'bg-amber-50 text-amber-800 border-amber-200',
    Normal: 'bg-slate-100 text-slate-700 border-slate-200',
  };
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${map[priority]}`}
    >
      {priority} Priority
    </span>
  );
};
