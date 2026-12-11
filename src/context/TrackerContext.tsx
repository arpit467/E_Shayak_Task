import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { createInitialOrderState, STORAGE_KEY } from '../data/initialData';
import type {
  ActivityUpdate,
  BusinessVerificationData,
  DocumentStatus,
  OrderState,
  SupportTicket,
} from '../types/tracker';

interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: 'success' | 'info' | 'warning';
}

interface TrackerContextValue {
  state: OrderState;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  uploadOrReplaceDocument: (docId: string, file: File, customerNote?: string) => void;
  simulateVerifyDocument: (docId: string) => void;
  completeAction: (
    actionId: string,
    resolutionSummary: string,
    businessUpdates?: Partial<BusinessVerificationData>
  ) => void;
  sendCustomerMessage: (text: string) => void;
  submitSupportTicket: (
    ticket: Omit<SupportTicket, 'id' | 'createdAt' | 'status'>
  ) => SupportTicket;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  markUpdatesRead: () => void;
  advanceDemoStage: () => void;
  resetDemoData: () => void;
}

const TrackerContext = createContext<TrackerContextValue | undefined>(undefined);

function formatCurrentTimestamp(): string {
  const now = new Date();
  const datePart = now.toLocaleDateString('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const timePart = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  return `${datePart} · ${timePart}`;
}

function formatShortTime(): string {
  const now = new Date();
  return now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function computeProgress(next: OrderState): number {
  const completedStages = next.stages.filter((s) => s.status === 'completed').length;
  // Base baseline at Stage 3 (2 completed stages) with 0 new customer resolutions = 35%
  if (completedStages === 2 && next.currentStageNumber === 3) {
    const resolvedActions = next.actions.filter((a) => a.status === 'completed').length;
    const docsWithoutIssues = next.documents.filter(
      (d) => d.status !== 'Required' && d.status !== 'Changes Required'
    ).length;
    // Initial has 4 docs without issues (2 verified, 1 under review, 1 uploaded) & 0 completed actions -> 35%
    const extraDocs = Math.max(0, docsWithoutIssues - 4);
    const bonus = Math.min(12, resolvedActions * 2 + extraDocs * 2);
    return Math.min(48, 35 + bonus);
  }
  if (completedStages >= 8) return 100;
  return Math.min(95, Math.round((completedStages / 8) * 100) + 10);
}

export const TrackerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<OrderState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as OrderState;
        if (parsed && parsed.orderId === 'ESA-2027-00124' && Array.isArray(parsed.stages)) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial state if storage is corrupted
    }
    return createInitialOrderState();
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { ...toast, id }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4500);
    },
    []
  );

  const uploadOrReplaceDocument = useCallback(
    (docId: string, file: File, customerNote?: string) => {
      const timestamp = formatCurrentTimestamp();
      setState((prev) => {
        const targetDoc = prev.documents.find((d) => d.id === docId);
        if (!targetDoc) return prev;

        const isReplacement = Boolean(targetDoc.fileName);
        const updatedDocs = prev.documents.map((doc) => {
          if (doc.id !== docId) return doc;
          return {
            ...doc,
            status: 'Under Review' as DocumentStatus,
            fileName: file.name,
            fileSize: formatFileSize(file.size),
            fileType: file.type || 'application/octet-stream',
            uploadedAt: timestamp,
            professionalComment: customerNote?.trim()
              ? `Submitted by Rahul (${customerNote.trim()}). Queued for Priya Sharma's verification.`
              : `${isReplacement ? 'Replacement file' : 'Document'} received (${file.name}). Now Under Review by Priya Sharma.`,
          };
        });

        const docBlockersRemaining = updatedDocs.some(
          (d) => d.status === 'Required' || d.status === 'Changes Required'
        );

        const updatedActions = prev.actions.map((act) => {
          if (act.id === 'act-1' && !docBlockersRemaining && act.status === 'pending') {
            return {
              ...act,
              status: 'completed' as const,
              completedAt: timestamp,
              resolutionSummary: 'All required & updated office documents uploaded for verification.',
            };
          }
          return act;
        });

        const newUpdate: ActivityUpdate = {
          id: `upd-${Date.now()}`,
          category: 'document',
          title: `${isReplacement ? 'Replaced' : 'Uploaded'}: ${targetDoc.name}`,
          message: `${file.name} (${formatFileSize(file.size)}) was uploaded and automatically moved to Under Review for Priya Sharma.${customerNote?.trim() ? ` Note: "${customerNote.trim()}"` : ''}`,
          author: prev.customer.name,
          authorRole: 'Customer Upload',
          timestamp,
          stageRef: `Stage ${prev.currentStageNumber}`,
        };

        const updatedStages = prev.stages.map((st) => {
          if (st.stepNumber !== prev.currentStageNumber) return st;
          return {
            ...st,
            updates: [
              {
                id: `su-${Date.now()}`,
                time: timestamp,
                author: prev.customer.name,
                text: `${isReplacement ? 'Replaced' : 'Uploaded'} ${targetDoc.name} (${file.name}).`,
              },
              ...st.updates,
            ],
          };
        });

        const nextState: OrderState = {
          ...prev,
          documents: updatedDocs,
          actions: updatedActions,
          stages: updatedStages,
          updates: [newUpdate, ...prev.updates],
          notifications: [
            {
              id: `notif-${Date.now()}`,
              title: `${targetDoc.name} submitted`,
              message: `${file.name} is now Under Review by Priya Sharma.`,
              time: `Today · ${formatShortTime()}`,
              read: false,
              route: '/documents',
              type: 'update',
            },
            ...prev.notifications,
          ],
        };
        nextState.progressPercent = computeProgress(nextState);
        return nextState;
      });

      pushToast({
        title: 'Document uploaded successfully',
        description: `${file.name} saved and routed to Priya Sharma for review.`,
        tone: 'success',
      });
    },
    [pushToast]
  );

  const simulateVerifyDocument = useCallback(
    (docId: string) => {
      const timestamp = formatCurrentTimestamp();
      setState((prev) => {
        const target = prev.documents.find((d) => d.id === docId);
        if (!target) return prev;

        const updatedDocs = prev.documents.map((doc) =>
          doc.id === docId
            ? {
                ...doc,
                status: 'Verified' as DocumentStatus,
                reviewedBy: 'Priya Sharma',
                professionalComment:
                  'Verified by Priya Sharma (Demo Check): Document meets clarity and date requirements.',
              }
            : doc
        );

        const nextState: OrderState = {
          ...prev,
          documents: updatedDocs,
          updates: [
            {
              id: `upd-${Date.now()}`,
              category: 'document',
              title: `Verified: ${target.name}`,
              message: `Priya Sharma marked ${target.name} as Verified.`,
              author: 'Priya Sharma',
              authorRole: 'Assigned Professional',
              timestamp,
              stageRef: `Stage ${prev.currentStageNumber}`,
            },
            ...prev.updates,
          ],
        };
        nextState.progressPercent = computeProgress(nextState);
        return nextState;
      });

      pushToast({
        title: 'Demo verification applied',
        description: 'Document status updated to Verified.',
        tone: 'info',
      });
    },
    [pushToast]
  );

  const completeAction = useCallback(
    (
      actionId: string,
      resolutionSummary: string,
      businessUpdates?: Partial<BusinessVerificationData>
    ) => {
      const timestamp = formatCurrentTimestamp();
      setState((prev) => {
        const target = prev.actions.find((a) => a.id === actionId);
        if (!target) return prev;

        const updatedActions = prev.actions.map((act) =>
          act.id === actionId
            ? {
                ...act,
                status: 'completed' as const,
                completedAt: timestamp,
                resolutionSummary,
              }
            : act
        );

        const nextBusiness = businessUpdates
          ? { ...prev.businessInfo, ...businessUpdates }
          : prev.businessInfo;

        const newUpdate: ActivityUpdate = {
          id: `upd-${Date.now()}`,
          category: target.category === 'query' ? 'customer' : 'order',
          title: `Completed Action: ${target.title}`,
          message: resolutionSummary,
          author: prev.customer.name,
          authorRole: 'Customer Confirmation',
          timestamp,
          stageRef: `Stage ${prev.currentStageNumber}`,
        };

        const nextState: OrderState = {
          ...prev,
          actions: updatedActions,
          businessInfo: nextBusiness,
          updates: [newUpdate, ...prev.updates],
          notifications: [
            {
              id: `notif-${Date.now()}`,
              title: 'Task completed',
              message: `${target.title} marked complete.`,
              time: `Today · ${formatShortTime()}`,
              read: false,
              route: '/actions',
              type: 'milestone',
            },
            ...prev.notifications,
          ],
        };
        nextState.progressPercent = computeProgress(nextState);
        return nextState;
      });

      pushToast({
        title: 'Action completed',
        description: resolutionSummary,
        tone: 'success',
      });
    },
    [pushToast]
  );

  const sendCustomerMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const timestamp = formatCurrentTimestamp();

      setState((prev) => ({
        ...prev,
        updates: [
          {
            id: `upd-${Date.now()}`,
            category: 'customer',
            title: 'Message sent to Priya Sharma',
            message: trimmed,
            author: prev.customer.name,
            authorRole: 'Customer',
            timestamp,
            stageRef: `Stage ${prev.currentStageNumber}`,
          },
          ...prev.updates,
        ],
      }));

      pushToast({
        title: 'Message sent',
        description: 'Delivered to Priya Sharma (demo advisor thread).',
        tone: 'success',
      });

      // Simulated advisor reply for realistic interactive demo feel
      setTimeout(() => {
        const replyTime = formatCurrentTimestamp();
        setState((prev) => ({
          ...prev,
          updates: [
            {
              id: `upd-reply-${Date.now()}`,
              category: 'professional',
              title: 'Reply from Priya Sharma',
              message: `Thanks Rahul — I have received your note ("${trimmed.slice(0, 72)}${trimmed.length > 72 ? '…' : ''}") and updated your Order ESA-2027-00124 file. I will confirm once the verification check wraps up.`,
              author: prev.professional.name,
              authorRole: 'Assigned Professional (Simulated Reply)',
              timestamp: replyTime,
              stageRef: `Stage ${prev.currentStageNumber}`,
              isUnread: true,
            },
            ...prev.updates,
          ],
          notifications: [
            {
              id: `notif-reply-${Date.now()}`,
              title: 'Priya Sharma replied',
              message: 'New advisor response on Order ESA-2027-00124.',
              time: `Today · ${formatShortTime()}`,
              read: false,
              route: '/updates',
              type: 'update',
            },
            ...prev.notifications,
          ],
        }));
      }, 1100);
    },
    [pushToast]
  );

  const submitSupportTicket = useCallback(
    (ticket: Omit<SupportTicket, 'id' | 'createdAt' | 'status'>) => {
      const createdAt = formatCurrentTimestamp();
      const newTicket: SupportTicket = {
        ...ticket,
        id: `TKT-${Math.floor(1050 + Math.random() * 8900)}`,
        createdAt,
        status: 'Assigned to Priya Sharma',
      };

      setState((prev) => ({
        ...prev,
        supportTickets: [newTicket, ...prev.supportTickets],
        updates: [
          {
            id: `upd-tkt-${Date.now()}`,
            category: 'order',
            title: `Support query logged (${newTicket.id})`,
            message: `${newTicket.subject} — Routed to ${prev.professional.name} via ${newTicket.contactPreference}.`,
            author: prev.customer.name,
            authorRole: 'Support Request',
            timestamp: createdAt,
            stageRef: `Stage ${prev.currentStageNumber}`,
          },
          ...prev.updates,
        ],
        notifications: [
          {
            id: `notif-tkt-${Date.now()}`,
            title: `Ticket ${newTicket.id} submitted`,
            message: newTicket.subject,
            time: `Today · ${formatShortTime()}`,
            read: false,
            route: '/support',
            type: 'update',
          },
          ...prev.notifications,
        ],
      }));

      pushToast({
        title: `Query ${newTicket.id} submitted`,
        description: 'Assigned to Priya Sharma for follow-up.',
        tone: 'success',
      });

      return newTicket;
    },
    [pushToast]
  );

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const markUpdatesRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      updates: prev.updates.map((u) => (u.isUnread ? { ...u, isUnread: false } : u)),
    }));
  }, []);

  const advanceDemoStage = useCallback(() => {
    const timestamp = formatCurrentTimestamp();
    setState((prev) => {
      if (prev.currentStageNumber >= 8 && prev.stages[7].status === 'completed') {
        return prev;
      }

      const nextStageNum =
        prev.currentStageNumber === 8 ? 8 : prev.currentStageNumber + 1;
      const completingFinal = prev.currentStageNumber === 8;

      const updatedStages = prev.stages.map((st) => {
        if (completingFinal) {
          return {
            ...st,
            status: 'completed' as const,
            timestamp: st.stepNumber === 8 ? `${timestamp} (Demo Preview)` : st.timestamp,
          };
        }
        if (st.stepNumber < nextStageNum) {
          return {
            ...st,
            status: 'completed' as const,
            timestamp:
              st.status === 'current' ? `${timestamp} (Demo Completed)` : st.timestamp,
          };
        }
        if (st.stepNumber === nextStageNum) {
          return {
            ...st,
            status: 'current' as const,
            timestamp: `${timestamp} · Active Now (Demo Preview)`,
            updates: [
              {
                id: `su-adv-${Date.now()}`,
                time: timestamp,
                author: 'Priya Sharma',
                text: `Stage ${st.stepNumber} (${st.title}) is now active in demo simulation.`,
              },
              ...st.updates,
            ],
          };
        }
        return st;
      });

      const targetStage = updatedStages.find((s) => s.stepNumber === nextStageNum)!;

      const nextState: OrderState = {
        ...prev,
        currentStageNumber: nextStageNum,
        stages: updatedStages,
        updates: [
          {
            id: `upd-adv-${Date.now()}`,
            category: 'order',
            title: completingFinal
              ? 'Registration Completed (Demo Simulation)'
              : `Advanced to Stage ${nextStageNum}: ${targetStage.title}`,
            message: completingFinal
              ? 'All 8 stages of the illustrative registration workflow are now marked completed.'
              : targetStage.plainEnglishSummary,
            author: 'eSahayak Demo Simulator',
            authorRole: 'Workflow Milestone',
            timestamp,
            stageRef: targetStage.title,
          },
          ...prev.updates,
        ],
        notifications: [
          {
            id: `notif-adv-${Date.now()}`,
            title: completingFinal
              ? 'Registration Completed (Demo)'
              : `Stage ${nextStageNum}: ${targetStage.title}`,
            message: completingFinal
              ? 'Illustrative incorporation journey complete.'
              : 'Timeline progressed in demo mode.',
            time: `Today · ${formatShortTime()}`,
            read: false,
            route: '/tracking',
            type: 'milestone',
          },
          ...prev.notifications,
        ],
      };

      nextState.progressPercent = computeProgress(nextState);
      return nextState;
    });

    pushToast({
      title: 'Timeline advanced (Demo Preview)',
      description: 'Use "Reset Demo" anytime to return to the 35% Stage 3 baseline.',
      tone: 'info',
    });
  }, [pushToast]);

  const resetDemoData = useCallback(() => {
    const fresh = createInitialOrderState();
    setState(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
    pushToast({
      title: 'Demo workspace reset',
      description: 'Restored Order ESA-2027-00124 to initial 35% Stage 3 state.',
      tone: 'info',
    });
  }, [pushToast]);

  return (
    <TrackerContext.Provider
      value={{
        state,
        toasts,
        dismissToast,
        pushToast,
        uploadOrReplaceDocument,
        simulateVerifyDocument,
        completeAction,
        sendCustomerMessage,
        submitSupportTicket,
        markNotificationRead,
        markAllNotificationsRead,
        markUpdatesRead,
        advanceDemoStage,
        resetDemoData,
      }}
    >
      {children}
    </TrackerContext.Provider>
  );
};

export function useTracker(): TrackerContextValue {
  const ctx = useContext(TrackerContext);
  if (!ctx) {
    throw new Error('useTracker must be used within a TrackerProvider');
  }
  return ctx;
}
