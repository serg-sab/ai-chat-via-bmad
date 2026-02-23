'use client';

import { useState } from 'react';
import { User, Bot, RefreshCw, Flag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { MarkdownRenderer } from '@/components/markdown/MarkdownRenderer';
import { ReportDialog } from './ReportDialog';
import type { MessageRole } from '@/types';

interface ChatMessageProps {
  id: string;
  role: MessageRole;
  content: string;
  isStreaming?: boolean;
  isLastAssistant?: boolean;
  onRegenerate?: () => void;
}

export function ChatMessage({ 
  id,
  role, 
  content, 
  isStreaming = false,
  isLastAssistant = false,
  onRegenerate,
}: ChatMessageProps) {
  const [showReportDialog, setShowReportDialog] = useState(false);
  const isUser = role === 'user';

  return (
    <div className={`group flex gap-4 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          isUser ? 'bg-primary' : 'bg-muted'
        }`}
      >
        {isUser ? (
          <User className="h-4 w-4 text-primary-foreground" />
        ) : (
          <Bot className="h-4 w-4 text-foreground" />
        )}
      </div>
      <div
        className={`flex max-w-[80%] flex-col gap-1 ${isUser ? 'items-end' : 'items-start'}`}
      >
        <div
          className={`rounded-2xl px-4 py-2 ${
            isUser
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-foreground'
          }`}
        >
          <div className="text-sm prose prose-sm dark:prose-invert max-w-none">
            {isUser ? (
              <span className="whitespace-pre-wrap">{content}</span>
            ) : (
              <MarkdownRenderer content={content} />
            )}
            {isStreaming && (
              <span className="ml-1 inline-block h-4 w-1 animate-pulse bg-current" />
            )}
          </div>
        </div>
        {!isUser && !isStreaming && (
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {isLastAssistant && onRegenerate && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onRegenerate}
                className="text-muted-foreground hover:text-foreground"
              >
                <RefreshCw className="h-3 w-3 mr-1" />
                Regenerate
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowReportDialog(true)}
              className="text-muted-foreground hover:text-destructive"
            >
              <Flag className="h-3 w-3 mr-1" />
              Report
            </Button>
          </div>
        )}
      </div>
      
      {showReportDialog && (
        <ReportDialog
          messageId={id}
          onClose={() => setShowReportDialog(false)}
        />
      )}
    </div>
  );
}
