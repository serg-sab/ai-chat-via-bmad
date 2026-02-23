'use client';

import { AlertCircle } from 'lucide-react';

interface RateLimitWarningProps {
  remaining: number;
  limit: number;
  resetAt: string;
}

export function RateLimitWarning({ remaining, limit, resetAt }: RateLimitWarningProps) {
  if (remaining > 2) {
    return null;
  }

  const resetTime = new Date(resetAt).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  if (remaining === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 mb-4">
        <div className="flex items-center gap-2 rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm">
          <AlertCircle className="h-4 w-4 text-destructive shrink-0" />
          <p className="text-destructive">
            Rate limit reached. You can send more messages after {resetTime}.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 mb-4">
      <div className="flex items-center gap-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20 px-4 py-3 text-sm">
        <AlertCircle className="h-4 w-4 text-yellow-500 shrink-0" />
        <p className="text-yellow-600 dark:text-yellow-400">
          {remaining} message{remaining !== 1 ? 's' : ''} remaining this hour. Resets at {resetTime}.
        </p>
      </div>
    </div>
  );
}
