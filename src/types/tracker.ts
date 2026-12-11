export type StageStatus = 'completed' | 'current' | 'upcoming';

export type DocumentStatus =
  | 'Required'
  | 'Uploaded'
  | 'Under Review'
  | 'Verified'
  | 'Changes Required';

export type ActionCategory = 'document' | 'business_info' | 'query' | 'review';
export type ActionStatus = 'pending' | 'completed';

export type UpdateCategory = 'professional' | 'order' | 'document' | 'customer';

export interface StageUpdateNote {
  id: string;
  time: string;
  author: string;
  text: string;
}

export interface RegistrationStage {
  id: string;
  stepNumber: number;
  title: string;
  shortTitle: string;
  status: StageStatus;
  description: string;
  plainEnglishSummary: string;
  timestamp: string;
  responsiblePerson: string;
  responsibleRole: string;
  estimatedDuration: string;
  updates: StageUpdateNote[];
}

export interface DocumentItem {
  id: string;
  name: string;
  category: 'Director KYC' | 'Registered Office' | 'Declarations';
  description: string;
  acceptedFormats: string;
  maxSizeMB: number;
  status: DocumentStatus;
  fileName?: string;
  fileSize?: string;
  fileType?: string;
  uploadedAt?: string;
  professionalComment?: string;
  reviewedBy?: string;
  required: boolean;
}

export interface ActivityUpdate {
  id: string;
  category: UpdateCategory;
  title: string;
  message: string;
  author: string;
  authorRole: string;
  timestamp: string;
  stageRef?: string;
  isUnread?: boolean;
}

export interface PendingAction {
  id: string;
  title: string;
  description: string;
  category: ActionCategory;
  priority: 'High' | 'Medium' | 'Normal';
  status: ActionStatus;
  dueLabel: string;
  ctaLabel: string;
  targetRoute: string;
  relatedDocId?: string;
  completedAt?: string;
  resolutionSummary?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  route: string;
  type: 'action' | 'update' | 'milestone';
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  priority: 'Normal' | 'Urgent';
  message: string;
  contactPreference: 'Email' | 'Phone Callback';
  createdAt: string;
  status: 'Open' | 'Assigned to Priya Sharma';
}

export interface BusinessVerificationData {
  proposedNamePrimary: string;
  proposedNameBackup: string;
  nicActivitySummary: string;
  authorizedCapital: string;
  paidUpCapital: string;
  registeredCity: string;
  directorsCount: number;
  verifiedByCustomer: boolean;
  applicationReviewedByCustomer: boolean;
  dinQueryAnswer?: string;
}

export interface OrderState {
  orderId: string;
  serviceName: string;
  customer: {
    name: string;
    firstName: string;
    email: string;
    phone: string;
    role: string;
    proposedCompany: string;
  };
  professional: {
    name: string;
    title: string;
    credentials: string;
    email: string;
    availability: string;
    responseSla: string;
  };
  progressPercent: number;
  estimatedCompletion: string;
  currentStageNumber: number;
  stages: RegistrationStage[];
  documents: DocumentItem[];
  updates: ActivityUpdate[];
  actions: PendingAction[];
  notifications: NotificationItem[];
  supportTickets: SupportTicket[];
  businessInfo: BusinessVerificationData;
}
