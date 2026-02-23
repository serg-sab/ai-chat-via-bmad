'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, Flag, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface Report {
  id: string;
  reason: string;
  description: string | null;
  status: string | null;
  createdAt: Date;
  reviewNotes: string | null;
  messageId: string;
  userId: string | null;
  conversationSnapshot: unknown;
}

interface ReportReviewDialogProps {
  report: Report;
  onClose: () => void;
}

export function ReportReviewDialog({ report, onClose }: ReportReviewDialogProps) {
  const router = useRouter();
  const [reviewNotes, setReviewNotes] = useState(report.reviewNotes || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const snapshot = report.conversationSnapshot as {
    messages?: Array<{ role: string; content: string; id: string }>;
    reportedMessageId?: string;
  } | null;

  const handleUpdateStatus = async (status: string) => {
    setIsSubmitting(true);
    try {
      await fetch(`/api/admin/reports/${report.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, reviewNotes }),
      });
      router.refresh();
      onClose();
    } catch (error) {
      console.error('Failed to update report:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-lg border border-border bg-background shadow-lg flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-2">
            <Flag className="h-5 w-5 text-destructive" />
            <h2 className="text-lg font-semibold text-foreground">Review Report</h2>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Report Details */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Reason</p>
              <p className="text-foreground capitalize">{report.reason}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <p className="text-foreground capitalize">{report.status || 'pending'}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Reported</p>
              <p className="text-foreground">{new Date(report.createdAt).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Reporter ID</p>
              <p className="text-foreground text-sm truncate">{report.userId || 'Anonymous'}</p>
            </div>
          </div>

          {report.description && (
            <div>
              <p className="text-sm text-muted-foreground mb-1">Description</p>
              <p className="text-foreground bg-muted/50 rounded-lg p-3">{report.description}</p>
            </div>
          )}

          {/* Conversation Context */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-medium text-foreground">Conversation Context</p>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto bg-muted/30 rounded-lg p-4">
              {snapshot?.messages?.map((msg, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-lg ${
                    msg.id === snapshot.reportedMessageId
                      ? 'bg-destructive/10 border border-destructive/30'
                      : msg.role === 'user'
                      ? 'bg-primary/10'
                      : 'bg-muted'
                  }`}
                >
                  <p className="text-xs text-muted-foreground mb-1 capitalize">
                    {msg.role}
                    {msg.id === snapshot.reportedMessageId && (
                      <span className="ml-2 text-destructive">(Reported)</span>
                    )}
                  </p>
                  <p className="text-sm text-foreground whitespace-pre-wrap">{msg.content}</p>
                </div>
              )) || (
                <p className="text-sm text-muted-foreground">No conversation context available</p>
              )}
            </div>
          </div>

          {/* Review Notes */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Review Notes
            </label>
            <textarea
              value={reviewNotes}
              onChange={(e) => setReviewNotes(e.target.value)}
              placeholder="Add notes about your review..."
              rows={3}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="border-t border-border px-6 py-4 flex gap-2 justify-end">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="secondary"
            onClick={() => handleUpdateStatus('reviewed')}
            disabled={isSubmitting}
          >
            Mark Reviewed
          </Button>
          <Button
            onClick={() => handleUpdateStatus('resolved')}
            disabled={isSubmitting}
          >
            Resolve
          </Button>
        </div>
      </div>
    </div>
  );
}
