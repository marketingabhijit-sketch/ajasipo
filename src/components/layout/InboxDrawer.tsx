import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCheck,
  Clock,
  ClipboardCheck,
  CreditCard,
  ArrowRight,
  Settings,
} from 'lucide-react';
import { useKaryo } from '../../store/useKaryoStore';
import { Badge, Button, Drawer, EmptyState } from '../ui';

export const InboxDrawer: React.FC = () => {
  const {
    inboxOpen,
    setInboxOpen,
    notifications,
    markAllNotificationsRead,
    markNotificationRead,
    navigate,
    approvePO,
  } = useKaryo();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const visible = filter === 'unread' ? notifications.filter((n) => !n.read) : notifications;
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <Drawer
      open={inboxOpen}
      onClose={() => setInboxOpen(false)}
      title="Approvals & Inbox"
      subtitle={unreadCount > 0 ? `${unreadCount} unread operational alerts` : 'All caught up'}
      width="max-w-md"
      headerExtra={
        unreadCount > 0 ? (
          <Button variant="ghost" size="sm" onClick={markAllNotificationsRead}>
            <CheckCheck className="w-3.5 h-3.5" />
            Mark all read
          </Button>
        ) : undefined
      }
    >
      <div className="flex items-center justify-between mb-4">
        <div className="inline-flex p-0.5 rounded-lg bg-karyo-surface-muted border border-karyo-border">
          {(['all', 'unread'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1 rounded-[6px] text-[12px] font-medium capitalize transition-colors ${
                filter === tab ? 'bg-white text-karyo-ink border border-karyo-border' : 'text-karyo-ink-secondary hover:text-karyo-ink'
              }`}
            >
              {tab} {tab === 'unread' && unreadCount > 0 ? `(${unreadCount})` : ''}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setInboxOpen(false);
            navigate('notifications');
          }}
          className="inline-flex items-center gap-1 text-[12px] font-medium text-karyo-accent hover:underline"
        >
          <Settings className="w-3.5 h-3.5" />
          Digest settings
        </button>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={<CheckCheck className="w-5 h-5" />}
          title="No unread alerts"
          description="Pending PO approvals, shortage flags, and overdue invoices will appear here."
        />
      ) : (
        <div className="space-y-2.5">
          {visible.map((n) => {
            const Icon =
              n.type === 'approval'
                ? ClipboardCheck
                : n.type === 'shortage'
                ? AlertTriangle
                : n.type === 'payment'
                ? CreditCard
                : Clock;
            const tone =
              n.severity === 'danger' ? 'danger' : n.severity === 'warning' ? 'warning' : n.severity === 'success' ? 'success' : 'info';
            return (
              <div
                key={n.id}
                className={`p-3.5 rounded-lg border transition-colors ${
                  n.read ? 'bg-white border-karyo-border' : 'bg-karyo-accent-tint/40 border-karyo-accent/25'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 shrink-0">
                    <Badge tone={tone} className="px-1.5 py-1">
                      <Icon className="w-3.5 h-3.5" />
                    </Badge>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[13px] font-semibold text-karyo-ink leading-snug">{n.title}</p>
                      <span className="text-[11px] text-karyo-ink-muted shrink-0">{n.timestamp}</span>
                    </div>
                    <p className="text-[12px] text-karyo-ink-secondary mt-0.5">{n.detail}</p>
                    <div className="flex items-center gap-2 mt-2.5">
                      {n.type === 'approval' && n.entityId && !n.read && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => approvePO(n.entityId!)}
                        >
                          Approve PO
                        </Button>
                      )}
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          markNotificationRead(n.id);
                          navigate(n.route, { entityId: n.entityId });
                        }}
                      >
                        Open
                        <ArrowRight className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Drawer>
  );
};
