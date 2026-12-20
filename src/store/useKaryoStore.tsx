import React, { createContext, useContext, useMemo, useState, useCallback, useEffect } from 'react';
import {
  AuditEntry,
  DebitNote,
  DesktopRoute,
  Dispatch,
  IndustryPreset,
  KaryoDocument,
  Language,
  MobileTab,
  NotificationItem,
  Payment,
  Project,
  PurchaseOrder,
  SiteLog,
  SiteTask,
  TaxInvoice,
  ToastMessage,
  UserRole,
  Vendor,
  WorkspaceSettings,
  WorkspaceUser,
} from '../types';
import {
  CANONICAL_TODAY,
  initialAuditLog,
  initialDebitNotes,
  initialDispatches,
  initialDocuments,
  initialInvoices,
  initialNotifications,
  initialPayments,
  initialPOs,
  initialProjects,
  initialSettings,
  initialSiteLogs,
  initialTasks,
  initialUsers,
  initialVendors,
} from '../data/canonical';
import { calcPOTotals, daysBetween } from '../lib/format';

interface KaryoContextValue {
  // Session & Navigation
  isAuthenticated: boolean;
  loginAs: (role: UserRole) => void;
  logout: () => void;
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  activeUser: WorkspaceUser;
  language: Language;
  setLanguage: (lang: Language) => void;
  route: DesktopRoute;
  navigate: (r: DesktopRoute, opts?: { projectId?: string; entityId?: string }) => void;
  selectedProjectId: string;
  setSelectedProjectId: (id: string) => void;
  selectedEntityId: string | null;
  clearSelectedEntity: () => void;
  mobileTab: MobileTab;
  setMobileTab: (tab: MobileTab) => void;
  confirmingDispatchId: string | null | 'pick';
  openDeliveryConfirm: (dispatchId: string | 'pick') => void;
  closeDeliveryConfirm: () => void;
  activeMobileProjectId: string;
  setActiveMobileProjectId: (id: string) => void;
  isOffline: boolean;
  setIsOffline: (offline: boolean) => void;
  syncOfflineQueue: () => void;
  isMobilePreview: boolean;
  setIsMobilePreview: (v: boolean) => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (v: boolean) => void;
  inboxOpen: boolean;
  setInboxOpen: (v: boolean) => void;
  quickModal: null | 'new-po' | 'new-project' | 'record-payment' | 'upload-doc';
  setQuickModal: (m: null | 'new-po' | 'new-project' | 'record-payment' | 'upload-doc') => void;

  // Data
  users: WorkspaceUser[];
  projects: Project[];
  vendors: Vendor[];
  purchaseOrders: PurchaseOrder[];
  dispatches: Dispatch[];
  invoices: TaxInvoice[];
  debitNotes: DebitNote[];
  payments: Payment[];
  documents: KaryoDocument[];
  tasks: SiteTask[];
  siteLogs: SiteLog[];
  notifications: NotificationItem[];
  settings: WorkspaceSettings;
  auditLog: AuditEntry[];

  // Derived Financial Helpers (SINGLE SOURCE OF TRUTH!)
  getProjectFinancials: (projectId: string) => {
    budget: number;
    committed: number;
    verified: number;
    paidGross: number;
    paidNet: number;
    debitNotes: number;
    uncommitted: number;
    payableBalance: number;
  };
  getPortfolioFinancials: () => {
    budget: number;
    committed: number;
    verified: number;
    paidGross: number;
    paidNet: number;
    debitNotes: number;
    uncommitted: number;
    outstandingPayables: number;
    overdueAmount: number;
    overdueCount: number;
    upcomingAmount: number;
    upcomingCount: number;
    pendingPOs: PurchaseOrder[];
    inTransitCount: number;
    discrepancyCount: number;
  };
  getInvoiceBalance: (invoiceId: string) => {
    total: number;
    debitNotes: number;
    paidGross: number;
    balance: number;
    isOverdue: boolean;
    daysOverdue: number;
  };
  getVendorFinancials: (vendorId: string) => {
    opening: number;
    totalBilled: number; // verified + discrepancy + awaiting
    verifiedBilled: number;
    debitNotes: number;
    totalPaidGross: number;
    closingBalance: number;
  };

  // Mutations
  approvePO: (poId: string) => void;
  rejectPO: (poId: string) => void;
  createPO: (po: Omit<PurchaseOrder, 'id' | 'poNumber' | 'revision' | 'createdBy'>) => PurchaseOrder;
  createProject: (project: Omit<Project, 'id' | 'code'>) => Project;
  addVendor: (vendor: Omit<Vendor, 'id'>) => Vendor;
  updateVendor: (vendorId: string, patch: Partial<Vendor>) => void;
  confirmDelivery: (payload: {
    dispatchId: string;
    receivedQty: number;
    challanNumber: string;
    photos: string[];
    varianceTypes: string[];
    varianceNote: string;
    hasVoiceNote: boolean;
  }) => void;
  advanceDispatchStage: (dispatchId: string, stage: Dispatch['stage'], note: string) => void;
  verifyInvoice: (invoiceId: string) => void;
  issueDebitNote: (payload: { invoiceId: string; amount: number; reason: string }) => void;
  recordPayment: (payload: {
    vendorId: string;
    invoiceId: string;
    grossApplied: number;
    tdsDeducted: number;
    retentionHeld: number;
    method: Payment['method'];
    utr: string;
    proofName?: string;
  }) => Payment;
  addDocument: (doc: Omit<KaryoDocument, 'id' | 'uploadedAt' | 'uploadedBy'>) => void;
  toggleTask: (taskId: string) => void;
  addSiteLog: (log: Omit<SiteLog, 'id' | 'date' | 'time' | 'author' | 'syncState'>) => void;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  updateSettings: (patch: Partial<WorkspaceSettings>) => void;
  setIndustryPreset: (preset: IndustryPreset) => void;
  inviteUser: (user: Omit<WorkspaceUser, 'id' | 'initials' | 'active' | 'lastActive'>) => void;

  // Toasts
  toasts: ToastMessage[];
  pushToast: (msg: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const KaryoContext = createContext<KaryoContextValue | null>(null);

const nowTime = () =>
  new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

export const KaryoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [activeRole, setActiveRoleState] = useState<UserRole>('owner');
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('karyo_lang');
      return saved === 'as' ? 'as' : 'en';
    } catch {
      return 'en';
    }
  });
  const [route, setRoute] = useState<DesktopRoute>('overview');
  const [selectedProjectId, setSelectedProjectId] = useState('p1');
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);
  const [mobileTab, setMobileTab] = useState<MobileTab>('home');
  const [confirmingDispatchId, setConfirmingDispatchId] = useState<string | null | 'pick'>(null);
  const [activeMobileProjectId, setActiveMobileProjectId] = useState('p1');
  const [isOffline, setIsOffline] = useState(false);
  const [isMobilePreview, setIsMobilePreview] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [quickModal, setQuickModal] = useState<null | 'new-po' | 'new-project' | 'record-payment' | 'upload-doc'>(null);

  const [users, setUsers] = useState<WorkspaceUser[]>(initialUsers);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [vendors, setVendors] = useState<Vendor[]>(initialVendors);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(initialPOs);
  const [dispatches, setDispatches] = useState<Dispatch[]>(initialDispatches);
  const [invoices, setInvoices] = useState<TaxInvoice[]>(initialInvoices);
  const [debitNotes, setDebitNotes] = useState<DebitNote[]>(initialDebitNotes);
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [documents, setDocuments] = useState<KaryoDocument[]>(initialDocuments);
  const [tasks, setTasks] = useState<SiteTask[]>(initialTasks);
  const [siteLogs, setSiteLogs] = useState<SiteLog[]>(initialSiteLogs);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [settings, setSettings] = useState<WorkspaceSettings>(initialSettings);
  const [auditLog, setAuditLog] = useState<AuditEntry[]>(initialAuditLog);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('karyo_lang', lang);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const activeUser = useMemo(() => {
    return users.find((u) => u.role === activeRole) ?? users[0];
  }, [users, activeRole]);

  const pushToast = useCallback((msg: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { ...msg, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addAudit = useCallback(
    (action: string, entity: string) => {
      setAuditLog((prev) => [
        {
          id: `al-${Date.now()}`,
          timestamp: `19 Dec · ${nowTime()}`,
          actor: activeUser.name,
          role: activeUser.title,
          action,
          entity,
        },
        ...prev,
      ]);
    },
    [activeUser]
  );

  const setActiveRole = useCallback((role: UserRole) => {
    setActiveRoleState(role);
    if (role === 'supervisor') {
      setIsMobilePreview(true);
      setMobileTab('home');
    } else {
      setIsMobilePreview(false);
      if (role === 'accountant') setRoute('finance');
      else if (role === 'admin') setRoute('procurement');
      else setRoute('overview');
    }
  }, []);

  const loginAs = useCallback(
    (role: UserRole) => {
      setIsAuthenticated(true);
      setActiveRole(role);
    },
    [setActiveRole]
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setConfirmingDispatchId(null);
    setInboxOpen(false);
    setCommandPaletteOpen(false);
  }, []);

  const navigate = useCallback((r: DesktopRoute, opts?: { projectId?: string; entityId?: string }) => {
    setRoute(r);
    if (opts?.projectId) setSelectedProjectId(opts.projectId);
    setSelectedEntityId(opts?.entityId ?? null);
    setInboxOpen(false);
  }, []);

  // Derived Financial Selectors — GUARANTEED reconciliation across all views
  const getInvoiceBalance = useCallback(
    (invoiceId: string) => {
      const inv = invoices.find((i) => i.id === invoiceId);
      if (!inv) return { total: 0, debitNotes: 0, paidGross: 0, balance: 0, isOverdue: false, daysOverdue: 0 };
      const dn = debitNotes.filter((d) => d.invoiceId === invoiceId).reduce((s, d) => s + d.amount, 0);
      const paid = payments.filter((p) => p.invoiceId === invoiceId).reduce((s, p) => s + p.grossApplied, 0);
      const balance = Math.max(0, inv.totalAmount - dn - paid);
      const diff = daysBetween(inv.dueDate, CANONICAL_TODAY);
      const isOverdue = balance > 0 && diff > 0;
      return { total: inv.totalAmount, debitNotes: dn, paidGross: paid, balance, isOverdue, daysOverdue: Math.max(0, diff) };
    },
    [invoices, debitNotes, payments]
  );

  const getProjectFinancials = useCallback(
    (projectId: string) => {
      const proj = projects.find((p) => p.id === projectId);
      const budget = proj?.approvedBudget ?? 0;
      const committed = purchaseOrders
        .filter((po) => po.projectId === projectId && po.approvalStatus === 'Approved')
        .reduce((s, po) => s + calcPOTotals(po.lines).total, 0);
      const projectInvs = invoices.filter((i) => i.projectId === projectId);
      const verifiedRaw = projectInvs
        .filter((i) => i.matchStatus === 'Verified')
        .reduce((s, i) => s + i.totalAmount, 0);
      const dn = debitNotes.filter((d) => d.projectId === projectId).reduce((s, d) => s + d.amount, 0);
      const verified = Math.max(0, verifiedRaw - dn);
      const paidGross = payments.filter((p) => p.projectId === projectId).reduce((s, p) => s + p.grossApplied, 0);
      const paidNet = payments.filter((p) => p.projectId === projectId).reduce((s, p) => s + p.netPaid, 0);
      const uncommitted = Math.max(0, budget - committed);
      const payableBalance = Math.max(0, verified - paidGross);
      return { budget, committed, verified, paidGross, paidNet, debitNotes: dn, uncommitted, payableBalance };
    },
    [projects, purchaseOrders, invoices, debitNotes, payments]
  );

  const getPortfolioFinancials = useCallback(() => {
    const budget = projects.reduce((s, p) => s + p.approvedBudget, 0);
    const committed = purchaseOrders
      .filter((po) => po.approvalStatus === 'Approved')
      .reduce((s, po) => s + calcPOTotals(po.lines).total, 0);
    const verifiedRaw = invoices.filter((i) => i.matchStatus === 'Verified').reduce((s, i) => s + i.totalAmount, 0);
    const dn = debitNotes.reduce((s, d) => s + d.amount, 0);
    const verified = Math.max(0, verifiedRaw - dn);
    const paidGross = payments.reduce((s, p) => s + p.grossApplied, 0);
    const paidNet = payments.reduce((s, p) => s + p.netPaid, 0);
    const uncommitted = Math.max(0, budget - committed);

    let outstandingPayables = 0;
    let overdueAmount = 0;
    let overdueCount = 0;
    let upcomingAmount = 0;
    let upcomingCount = 0;
    for (const inv of invoices) {
      const b = getInvoiceBalance(inv.id);
      if (b.balance > 0) {
        outstandingPayables += b.balance;
        if (b.isOverdue) {
          overdueAmount += b.balance;
          overdueCount++;
        } else {
          const daysUntil = daysBetween(CANONICAL_TODAY, inv.dueDate);
          if (daysUntil >= 0 && daysUntil <= 7) {
            upcomingAmount += b.balance;
            upcomingCount++;
          }
        }
      }
    }

    const pendingPOs = purchaseOrders.filter((po) => po.approvalStatus === 'Pending Approval');
    const inTransitCount = dispatches.filter((d) => ['Dispatched', 'In Transit', 'Arrived at Site'].includes(d.stage)).length;
    const discrepancyCount = invoices.filter((i) => i.matchStatus === 'Discrepancy').length;

    return {
      budget,
      committed,
      verified,
      paidGross,
      paidNet,
      debitNotes: dn,
      uncommitted,
      outstandingPayables,
      overdueAmount,
      overdueCount,
      upcomingAmount,
      upcomingCount,
      pendingPOs,
      inTransitCount,
      discrepancyCount,
    };
  }, [projects, purchaseOrders, invoices, debitNotes, payments, dispatches, getInvoiceBalance]);

  const getVendorFinancials = useCallback(
    (vendorId: string) => {
      const v = vendors.find((x) => x.id === vendorId);
      const opening = v?.openingBalance ?? 0;
      const vInvs = invoices.filter((i) => i.vendorId === vendorId);
      const totalBilled = vInvs.reduce((s, i) => s + i.totalAmount, 0);
      const verifiedBilled = vInvs.filter((i) => i.matchStatus === 'Verified').reduce((s, i) => s + i.totalAmount, 0);
      const dn = debitNotes.filter((d) => d.vendorId === vendorId).reduce((s, d) => s + d.amount, 0);
      const totalPaidGross = payments.filter((p) => p.vendorId === vendorId).reduce((s, p) => s + p.grossApplied, 0);
      const closingBalance = Math.max(0, opening + totalBilled - dn - totalPaidGross);
      return { opening, totalBilled, verifiedBilled, debitNotes: dn, totalPaidGross, closingBalance };
    },
    [vendors, invoices, debitNotes, payments]
  );

  // Mutations
  const approvePO = useCallback(
    (poId: string) => {
      const po = purchaseOrders.find((p) => p.id === poId);
      if (!po) return;
      setPurchaseOrders((prev) =>
        prev.map((p) =>
          p.id === poId
            ? { ...p, approvalStatus: 'Approved', approvedBy: activeUser.name, approvedAt: `19 Dec · ${nowTime()}` }
            : p
        )
      );
      setNotifications((prev) => prev.map((n) => (n.entityId === poId ? { ...n, read: true } : n)));
      addAudit('Approved Purchase Order', po.poNumber);
      pushToast({ title: `${po.poNumber} approved and committed to budget.`, type: 'success' });
    },
    [purchaseOrders, activeUser, addAudit, pushToast]
  );

  const rejectPO = useCallback(
    (poId: string) => {
      const po = purchaseOrders.find((p) => p.id === poId);
      if (!po) return;
      setPurchaseOrders((prev) => prev.map((p) => (p.id === poId ? { ...p, approvalStatus: 'Rejected' } : p)));
      addAudit('Returned PO for Revision', po.poNumber);
      pushToast({ title: `${po.poNumber} returned for revision.`, type: 'warning' });
    },
    [purchaseOrders, addAudit, pushToast]
  );

  const createPO = useCallback(
    (poInput: Omit<PurchaseOrder, 'id' | 'poNumber' | 'revision' | 'createdBy'>) => {
      const nextNum = 432 + purchaseOrders.length - initialPOs.length;
      const newPO: PurchaseOrder = {
        ...poInput,
        id: `po-${nextNum}`,
        poNumber: `PO-2026-0${nextNum}`,
        revision: 1,
        createdBy: activeUser.name,
      };
      setPurchaseOrders((prev) => [newPO, ...prev]);
      const totals = calcPOTotals(newPO.lines);
      if (newPO.approvalStatus === 'Pending Approval') {
        setNotifications((prev) => [
          {
            id: `n-${Date.now()}`,
            type: 'approval',
            title: `${newPO.poNumber} awaiting approval`,
            detail: `Submitted by ${activeUser.name} · ₹${totals.total.toLocaleString('en-IN')}`,
            timestamp: 'Just now',
            read: false,
            severity: 'warning',
            route: 'procurement',
            entityId: newPO.id,
          },
          ...prev,
        ]);
      }
      addAudit(`Created PO (${newPO.approvalStatus})`, newPO.poNumber);
      pushToast({
        title: `${newPO.poNumber} saved as ${newPO.approvalStatus}.`,
        type: 'success',
        actionLabel: 'View PO',
        onAction: () => navigate('procurement', { entityId: newPO.id }),
      });
      return newPO;
    },
    [purchaseOrders.length, activeUser, addAudit, pushToast, navigate]
  );

  const createProject = useCallback(
    (projInput: Omit<Project, 'id' | 'code'>) => {
      const idx = projects.length + 1;
      const newProj: Project = {
        ...projInput,
        id: `p${idx}`,
        code: `PRJ-26-0${idx}`,
      };
      setProjects((prev) => [newProj, ...prev]);
      addAudit('Created Project', newProj.name);
      pushToast({ title: `${newProj.name} created.`, type: 'success' });
      return newProj;
    },
    [projects.length, addAudit, pushToast]
  );

  const addVendor = useCallback(
    (vInput: Omit<Vendor, 'id'>) => {
      const v: Vendor = { ...vInput, id: `v-${Date.now()}` };
      setVendors((prev) => [v, ...prev]);
      addAudit('Added Vendor', v.name);
      pushToast({ title: `${v.name} added to directory.`, type: 'success' });
      return v;
    },
    [addAudit, pushToast]
  );

  const updateVendor = useCallback(
    (vendorId: string, patch: Partial<Vendor>) => {
      setVendors((prev) => prev.map((v) => (v.id === vendorId ? { ...v, ...patch } : v)));
      addAudit('Updated Vendor Profile', patch.name ?? vendorId);
      pushToast({ title: 'Vendor details updated.', type: 'success' });
    },
    [addAudit, pushToast]
  );

  const confirmDelivery = useCallback(
    (payload: {
      dispatchId: string;
      receivedQty: number;
      challanNumber: string;
      photos: string[];
      varianceTypes: string[];
      varianceNote: string;
      hasVoiceNote: boolean;
    }) => {
      const dsp = dispatches.find((d) => d.id === payload.dispatchId);
      if (!dsp) return;
      const grn = `GRN-2026-${1094 + Math.floor(Math.random() * 90)}`;
      const isShort = payload.receivedQty < dsp.dispatchedQty;
      const syncState = isOffline ? 'queued' : 'synced';

      setDispatches((prev) =>
        prev.map((d) =>
          d.id === payload.dispatchId
            ? {
                ...d,
                receivedQty: payload.receivedQty,
                challanNumber: payload.challanNumber,
                grnNumber: grn,
                varianceTypes: payload.varianceTypes,
                varianceNote: payload.varianceNote,
                hasVoiceNote: payload.hasVoiceNote,
                photos: payload.photos,
                stage: 'Delivered',
                actualArrival: d.actualArrival ?? `2026-12-19 ${nowTime()}`,
                syncState,
                events: [
                  ...d.events,
                  {
                    id: `e-${Date.now()}`,
                    stage: 'Delivered',
                    timestamp: `19 Dec · ${nowTime()}`,
                    note: `Confirmed ${payload.receivedQty}/${d.dispatchedQty} ${d.unit} · Challan ${payload.challanNumber}${isOffline ? ' (Queued Offline)' : ''}`,
                    actor: activeUser.name,
                  },
                ],
              }
            : d
        )
      );

      setDocuments((prev) => [
        {
          id: `doc-${Date.now()}`,
          title: `Challan #${payload.challanNumber} — ${vendors.find((v) => v.id === dsp.vendorId)?.name ?? 'Vendor'}`,
          docNumber: payload.challanNumber,
          type: 'Delivery challan',
          projectId: dsp.projectId,
          vendorId: dsp.vendorId,
          poId: dsp.poId,
          dispatchId: dsp.id,
          uploadedAt: `19 Dec 2026 · ${nowTime()}`,
          uploadedBy: activeUser.name,
          fileSize: `${280 + payload.photos.length * 140} KB`,
          status: isShort ? 'Shortage Flag' : 'Pending Review',
          summaryMeta: {
            Vehicle: dsp.vehicleNumber,
            Dispatched: `${dsp.dispatchedQty} ${dsp.unit}`,
            Received: `${payload.receivedQty} ${dsp.unit}`,
            GRN: grn,
          },
          discrepancyText: isShort ? payload.varianceNote || `Shortage of ${(dsp.dispatchedQty - payload.receivedQty).toFixed(2)} ${dsp.unit} flagged at gate.` : undefined,
          syncState,
        },
        ...prev,
      ]);

      setTasks((prev) => prev.map((t) => (t.id === 't1' && dsp.id === 'd1' ? { ...t, done: true } : t)));
      setSiteLogs((prev) => [
        {
          id: `sl-${Date.now()}`,
          projectId: dsp.projectId,
          date: CANONICAL_TODAY,
          time: nowTime(),
          author: activeUser.name,
          category: 'Delivery',
          summary: `${payload.receivedQty}/${dsp.dispatchedQty} ${dsp.unit} received (${dsp.vehicleNumber}) · ${grn}`,
          hasVoiceNote: payload.hasVoiceNote,
          syncState,
        },
        ...prev,
      ]);

      if (!isOffline) {
        addAudit('Confirmed Delivery (GRN)', `${grn} · ${dsp.vehicleNumber}`);
        if (isShort) {
          setNotifications((prev) => [
            {
              id: `n-${Date.now()}`,
              type: 'shortage',
              title: `Shortage on Challan #${payload.challanNumber}`,
              detail: `${dsp.vehicleNumber} · ${payload.receivedQty}/${dsp.dispatchedQty} ${dsp.unit} received`,
              timestamp: 'Just now',
              read: false,
              severity: 'danger',
              route: 'documents',
            },
            ...prev,
          ]);
        }
      }

      pushToast({
        title: isOffline ? `${grn} saved offline — will auto-sync.` : `${grn} confirmed & synced to Owner Dashboard.`,
        type: isOffline ? 'warning' : 'success',
      });
    },
    [dispatches, isOffline, activeUser, vendors, addAudit, pushToast]
  );

  const syncOfflineQueue = useCallback(() => {
    const queuedCount =
      dispatches.filter((d) => d.syncState === 'queued').length +
      documents.filter((d) => d.syncState === 'queued').length +
      siteLogs.filter((l) => l.syncState === 'queued').length;
    setDispatches((prev) => prev.map((d) => ({ ...d, syncState: 'synced' })));
    setDocuments((prev) => prev.map((d) => ({ ...d, syncState: 'synced' })));
    setSiteLogs((prev) => prev.map((l) => ({ ...l, syncState: 'synced' })));
    setIsOffline(false);
    pushToast({
      title: queuedCount > 0 ? `Synced ${queuedCount} queued field updates.` : 'All field records are up to date.',
      type: 'success',
    });
  }, [dispatches, documents, siteLogs, pushToast]);

  const advanceDispatchStage = useCallback(
    (dispatchId: string, stage: Dispatch['stage'], note: string) => {
      setDispatches((prev) =>
        prev.map((d) =>
          d.id === dispatchId
            ? {
                ...d,
                stage,
                delayedNote: stage === 'Verified' || stage === 'Delivered' ? undefined : d.delayedNote,
                events: [...d.events, { id: `e-${Date.now()}`, stage, timestamp: `19 Dec · ${nowTime()}`, note, actor: activeUser.name }],
              }
            : d
        )
      );
      addAudit(`Dispatch → ${stage}`, dispatchId);
      pushToast({ title: `Dispatch updated to ${stage}.`, type: 'success' });
    },
    [activeUser, addAudit, pushToast]
  );

  const verifyInvoice = useCallback(
    (invoiceId: string) => {
      const inv = invoices.find((i) => i.id === invoiceId);
      if (!inv) return;
      setInvoices((prev) =>
        prev.map((i) =>
          i.id === invoiceId ? { ...i, matchStatus: 'Verified', verifiedBy: activeUser.name, verifiedAt: CANONICAL_TODAY } : i
        )
      );
      addAudit('3-Way Matched & Verified Bill', inv.invoiceNumber);
      pushToast({ title: `${inv.invoiceNumber} verified and moved to Payables.`, type: 'success' });
    },
    [invoices, activeUser, addAudit, pushToast]
  );

  const issueDebitNote = useCallback(
    (payload: { invoiceId: string; amount: number; reason: string }) => {
      const inv = invoices.find((i) => i.id === payload.invoiceId);
      if (!inv) return;
      const dnNum = `DN-2026-0${12 + debitNotes.length}`;
      const dn: DebitNote = {
        id: `dn-${Date.now()}`,
        noteNumber: dnNum,
        invoiceId: inv.id,
        vendorId: inv.vendorId,
        projectId: inv.projectId,
        date: CANONICAL_TODAY,
        amount: payload.amount,
        reason: payload.reason,
        issuedBy: activeUser.name,
      };
      setDebitNotes((prev) => [dn, ...prev]);
      setInvoices((prev) =>
        prev.map((i) =>
          i.id === inv.id
            ? { ...i, matchStatus: 'Verified', discrepancyNote: undefined, verifiedBy: activeUser.name, verifiedAt: CANONICAL_TODAY }
            : i
        )
      );
      addAudit('Issued Debit Note & Verified Bill', `${dnNum} (−₹${payload.amount.toLocaleString('en-IN')})`);
      pushToast({ title: `${dnNum} issued. ${inv.invoiceNumber} adjusted & verified.`, type: 'success' });
    },
    [invoices, debitNotes.length, activeUser, addAudit, pushToast]
  );

  const recordPayment = useCallback(
    (payload: {
      vendorId: string;
      invoiceId: string;
      grossApplied: number;
      tdsDeducted: number;
      retentionHeld: number;
      method: Payment['method'];
      utr: string;
      proofName?: string;
    }) => {
      const inv = invoices.find((i) => i.id === payload.invoiceId);
      const netPaid = Math.max(0, payload.grossApplied - payload.tdsDeducted - payload.retentionHeld);
      const payNum = `PAY-2026-${209 + payments.length}`;
      const p: Payment = {
        id: `pay-${Date.now()}`,
        paymentNumber: payNum,
        vendorId: payload.vendorId,
        invoiceId: payload.invoiceId,
        projectId: inv?.projectId ?? 'p1',
        date: CANONICAL_TODAY,
        grossApplied: payload.grossApplied,
        tdsDeducted: payload.tdsDeducted,
        retentionHeld: payload.retentionHeld,
        netPaid,
        method: payload.method,
        utr: payload.utr,
        proofName: payload.proofName,
        recordedBy: activeUser.name,
      };
      setPayments((prev) => [p, ...prev]);
      setDocuments((prev) => [
        {
          id: `doc-pay-${Date.now()}`,
          title: `Payment Receipt — ${payload.utr}`,
          docNumber: payload.utr,
          type: 'Payment receipt',
          projectId: p.projectId,
          vendorId: p.vendorId,
          poId: inv?.poId,
          uploadedAt: `19 Dec 2026 · ${nowTime()}`,
          uploadedBy: activeUser.name,
          fileSize: '186 KB',
          status: 'Settled',
          summaryMeta: {
            Receipt: payNum,
            Method: payload.method,
            Gross: `₹${payload.grossApplied.toLocaleString('en-IN')}`,
            'Net Paid': `₹${netPaid.toLocaleString('en-IN')}`,
          },
        },
        ...prev,
      ]);
      addAudit('Recorded Payment', `${payNum} · ${payload.utr}`);
      pushToast({ title: `${payNum} recorded & receipt generated.`, type: 'success' });
      return p;
    },
    [invoices, payments.length, activeUser, addAudit, pushToast]
  );

  const addDocument = useCallback(
    (doc: Omit<KaryoDocument, 'id' | 'uploadedAt' | 'uploadedBy'>) => {
      setDocuments((prev) => [
        {
          ...doc,
          id: `doc-${Date.now()}`,
          uploadedAt: `19 Dec 2026 · ${nowTime()}`,
          uploadedBy: activeUser.name,
        },
        ...prev,
      ]);
      addAudit('Uploaded Document', doc.title);
      pushToast({ title: `${doc.title} uploaded to vault.`, type: 'success' });
    },
    [activeUser, addAudit, pushToast]
  );

  const toggleTask = useCallback(
    (taskId: string) => {
      setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)));
    },
    []
  );

  const addSiteLog = useCallback(
    (log: Omit<SiteLog, 'id' | 'date' | 'time' | 'author' | 'syncState'>) => {
      const syncState = isOffline ? 'queued' : 'synced';
      setSiteLogs((prev) => [
        { ...log, id: `sl-${Date.now()}`, date: CANONICAL_TODAY, time: nowTime(), author: activeUser.name, syncState },
        ...prev,
      ]);
      pushToast({
        title: isOffline ? 'Log saved offline — will sync automatically.' : `${log.category} saved & shared with office.`,
        type: isOffline ? 'warning' : 'success',
      });
    },
    [isOffline, activeUser, pushToast]
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const updateSettings = useCallback(
    (patch: Partial<WorkspaceSettings>) => {
      setSettings((prev) => ({ ...prev, ...patch }));
      pushToast({ title: 'Workspace settings saved.', type: 'success' });
    },
    [pushToast]
  );

  const setIndustryPreset = useCallback(
    (preset: IndustryPreset) => {
      setSettings((prev) => ({ ...prev, industryPreset: preset }));
      addAudit('Updated Industry Template', preset);
      pushToast({ title: `Workspace template switched to ${preset}.`, type: 'info' });
    },
    [addAudit, pushToast]
  );

  const inviteUser = useCallback(
    (user: Omit<WorkspaceUser, 'id' | 'initials' | 'active' | 'lastActive'>) => {
      const initials = user.name
        .split(' ')
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
      setUsers((prev) => [...prev, { ...user, id: `u-${Date.now()}`, initials, active: true, lastActive: 'Invited' }]);
      addAudit('Invited Team Member', `${user.name} (${user.role})`);
      pushToast({ title: `Invite sent to ${user.name} via WhatsApp & Email.`, type: 'success' });
    },
    [addAudit, pushToast]
  );

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((o) => !o);
      }
      if (e.key === 'Escape') {
        setCommandPaletteOpen(false);
        setInboxOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <KaryoContext.Provider
      value={{
        isAuthenticated,
        loginAs,
        logout,
        activeRole,
        setActiveRole,
        activeUser,
        language,
        setLanguage,
        route,
        navigate,
        selectedProjectId,
        setSelectedProjectId,
        selectedEntityId,
        clearSelectedEntity: () => setSelectedEntityId(null),
        mobileTab,
        setMobileTab,
        confirmingDispatchId,
        openDeliveryConfirm: (id) => setConfirmingDispatchId(id),
        closeDeliveryConfirm: () => setConfirmingDispatchId(null),
        activeMobileProjectId,
        setActiveMobileProjectId,
        isOffline,
        setIsOffline,
        syncOfflineQueue,
        isMobilePreview,
        setIsMobilePreview,
        commandPaletteOpen,
        setCommandPaletteOpen,
        inboxOpen,
        setInboxOpen,
        quickModal,
        setQuickModal,
        users,
        projects,
        vendors,
        purchaseOrders,
        dispatches,
        invoices,
        debitNotes,
        payments,
        documents,
        tasks,
        siteLogs,
        notifications,
        settings,
        auditLog,
        getProjectFinancials,
        getPortfolioFinancials,
        getInvoiceBalance,
        getVendorFinancials,
        approvePO,
        rejectPO,
        createPO,
        createProject,
        addVendor,
        updateVendor,
        confirmDelivery,
        advanceDispatchStage,
        verifyInvoice,
        issueDebitNote,
        recordPayment,
        addDocument,
        toggleTask,
        addSiteLog,
        markAllNotificationsRead,
        markNotificationRead,
        updateSettings,
        setIndustryPreset,
        inviteUser,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </KaryoContext.Provider>
  );
};

export function useKaryo() {
  const ctx = useContext(KaryoContext);
  if (!ctx) throw new Error('useKaryo must be used inside KaryoProvider');
  return ctx;
}
