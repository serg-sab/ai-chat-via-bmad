'use client';

import { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

interface SignupPromptProps {
  messageCount: number;
  remaining: number;
  limit: number;
}

export function SignupPrompt({ messageCount, remaining, limit }: SignupPromptProps) {
  const [dismissed, setDismissed] = useState(false);

  // Show after 3 messages
  if (messageCount < 3 || dismissed) {
    return null;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 mb-4">
      <div className="relative rounded-lg border border-primary/20 bg-primary/5 p-4">
        <button
          onClick={() => setDismissed(true)}
          className="absolute right-2 top-2 text-muted-foreground hover:text-foreground"
          aria-label="Dismiss"
        >
          <X className="h-4 w-4" />
        </button>
        
        <div className="flex items-start gap-3">
          <div className="rounded-full bg-primary/10 p-2">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-foreground">
              Enjoying AI Chat?
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Sign up to save your conversations, get {limit * 10}x more messages per hour, 
              and unlock additional features.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {remaining} of {limit} messages remaining this hour
            </p>
            <div className="mt-3">
              <Link href="/login">
                <Button size="sm">
                  Sign Up Free
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
