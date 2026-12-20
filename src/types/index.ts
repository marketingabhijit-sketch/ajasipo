export type Language = 'en' | 'as';

export type UserRole = 'owner' | 'admin' | 'accountant' | 'supervisor';

export type IndustryPreset = 'infrastructure' | 'trading' | 'manufacturing' | 'logistics';

export type DesktopRoute =
  | 'overview'
  | 'projects'
  | 'project-detail'
  | 'vendors'
  | 'procurement'
  | 'dispatch'
  | 'finance'
  | 'documents'
  | 'reports'
  | 'notifications'
  | 'settings';

export type MobileTab = 'home' | 'deliveries' | 'uploads' | 'updates';

export interface WorkspaceUser {
  id: string;
  name: string;
  role: UserRole;
  title: string;
  phone: string;
  email: string;
  initials: string;
  assignedProjectIds: string[]; // empty = all projects
  active: boolean;
  lastActive: string;
}

export interface CostHead {
  id: string;
  name: string;
  allocated: number; // INR
}

export interface Project {
  id: string;
  code: string;
  name: string;
  location: string;
  district: string;
  client: string;
  contractRef: string;
  pmName: string;
  supervisorId: string;
  approvedBudget: number;
  costHeads: CostHead[];
  targetDate: string;
  status: 'On Track' | 'Budget Watch' | 'Schedule Watch' | 'Completed';
}

export type VendorCategory =
  | 'Materials'
  | 'Transportation'
  | 'Labour'
  | 'Equipment'
  | 'Subcontractors'
  | 'Other services';

export interface RateCardItem {
  id: string;
  itemName: string;
  unit: string;
  rate: number;
  gstRate: number;
}

export interface Vendor {
  id: string;
  name: string;
  category: VendorCategory;
  contactPerson: string;
  phone: string;
  email: string;
  gstin: string;
  pan: string;
  msmeReg?: string;
  address: string;
  paymentTerms: string;
  creditDays: number;
  tdsRate: number; // %
  bankName: string;
  accountMasked: string;
  ifsc: string;
  openingBalance: number; // INR payable carried forward (positive = we owe vendor)
  rateCard: RateCardItem[];
}

export interface POLineItem {
  id: string;
  description: string;
  costHeadId: string;
  qty: number;
  unit: string;
  rate: number;
  gstRate: number;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  projectId: string;
  vendorId: string;
  orderDate: string;
  expectedDeliveryDate: string;
  deliveryLocation: string;
  paymentMilestones: string;
  terms: string;
  attachmentName?: string;
  lines: POLineItem[];
  approvalStatus: 'Draft' | 'Pending Approval' | 'Approved' | 'Rejected';
  approvedBy?: string;
  approvedAt?: string;
  createdBy: string;
  revision: number;
}

export type DispatchStage =
  | 'Scheduled'
  | 'Dispatched'
  | 'In Transit'
  | 'Arrived at Site'
  | 'Delivered'
  | 'Verified';

export interface DispatchEvent {
  id: string;
  stage: DispatchStage;
  timestamp: string;
  note: string;
  actor: string;
}

export interface Dispatch {
  id: string;
  dispatchNumber: string;
  poId: string;
  projectId: string;
  vendorId: string;
  materialSummary: string;
  unit: string;
  dispatchedQty: number;
  receivedQty?: number;
  vehicleNumber: string;
  vehicleType: string;
  driverName: string;
  driverPhone: string;
  eta: string;
  actualArrival?: string;
  stage: DispatchStage;
  delayedNote?: string;
  challanNumber?: string;
  grnNumber?: string;
  varianceNote?: string;
  varianceTypes?: string[];
  hasVoiceNote?: boolean;
  photos?: string[];
  syncState?: 'synced' | 'queued';
  events: DispatchEvent[];
}

export interface TaxInvoice {
  id: string;
  invoiceNumber: string;
  poId: string;
  dispatchId?: string;
  projectId: string;
  vendorId: string;
  issueDate: string;
  dueDate: string;
  subtotal: number;
  gstAmount: number;
  totalAmount: number;
  billedQty?: number;
  receivedQty?: number;
  unit?: string;
  matchStatus: 'Awaiting Match' | 'Discrepancy' | 'Verified';
  discrepancyNote?: string;
  verifiedBy?: string;
  verifiedAt?: string;
}

export interface DebitNote {
  id: string;
  noteNumber: string;
  invoiceId: string;
  vendorId: string;
  projectId: string;
  date: string;
  amount: number;
  reason: string;
  issuedBy: string;
}

export interface Payment {
  id: string;
  paymentNumber: string;
  vendorId: string;
  invoiceId: string;
  projectId: string;
  date: string;
  grossApplied: number; // Reduces payable balance
  tdsDeducted: number;
  retentionHeld: number;
  netPaid: number; // Actual bank outflow
  method: 'NEFT / RTGS' | 'IMPS / UPI' | 'Cheque';
  utr: string;
  proofName?: string;
  recordedBy: string;
}

export type DocumentType =
  | 'Delivery challan'
  | 'Tax invoice'
  | 'Purchase order'
  | 'Proof of delivery'
  | 'Payment receipt'
  | 'Vendor agreement'
  | 'Other';

export interface KaryoDocument {
  id: string;
  title: string;
  docNumber: string;
  type: DocumentType;
  projectId?: string;
  vendorId?: string;
  poId?: string;
  dispatchId?: string;
  uploadedAt: string;
  uploadedBy: string;
  fileSize: string;
  status: 'Verified' | 'Shortage Flag' | 'Pending Review' | 'Settled' | 'Active';
  summaryMeta: Record<string, string>;
  discrepancyText?: string;
  syncState?: 'synced' | 'queued';
}

export interface SiteTask {
  id: string;
  projectId: string;
  title: string;
  titleAs: string;
  dueText: string;
  urgent?: boolean;
  done: boolean;
}

export interface SiteLog {
  id: string;
  projectId: string;
  date: string;
  time: string;
  author: string;
  category: 'Attendance' | 'Progress' | 'Shortage / Issue' | 'Delivery';
  summary: string;
  crewCount?: number;
  hasVoiceNote?: boolean;
  syncState: 'synced' | 'queued';
}

export interface NotificationItem {
  id: string;
  type: 'approval' | 'shortage' | 'delay' | 'payment' | 'dispatch' | 'verification';
  title: string;
  detail: string;
  timestamp: string;
  read: boolean;
  severity: 'danger' | 'warning' | 'info' | 'success';
  route: DesktopRoute;
  entityId?: string;
}

export interface WhatsAppSettings {
  morningDigestEnabled: boolean;
  morningDigestTime: string;
  eveningDigestEnabled: boolean;
  eveningDigestTime: string;
  digestLanguage: 'bilingual' | 'en' | 'as';
  recipients: { id: string; name: string; role: string; phone: string; scope: string }[];
  alerts: {
    challanVariancePct: number;
    challanVarianceEnabled: boolean;
    paymentDueHours: number;
    paymentDueEnabled: boolean;
    budgetCapPct: number;
    budgetCapEnabled: boolean;
    approvalOverAmount: number;
    approvalAlertEnabled: boolean;
  };
}

export interface WorkspaceSettings {
  companyName: string;
  gstin: string;
  address: string;
  state: string;
  financialYear: string;
  industryPreset: IndustryPreset;
  approvalThreshold: number; // POs above this require Owner approval
  whatsapp: WhatsAppSettings;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  entity: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  type: 'success' | 'info' | 'warning' | 'danger';
  actionLabel?: string;
  onAction?: () => void;
}
