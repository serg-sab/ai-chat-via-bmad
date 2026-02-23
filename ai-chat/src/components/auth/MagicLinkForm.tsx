'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { Button } from '@/components/ui/Button';
import { Mail, CheckCircle } from 'lucide-react';

export function MagicLinkForm() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await signIn('nodemailer', {
        email,
        redirect: false,
        callbackUrl: '/',
      });

      if (result?.error) {
        setError('Failed to send magic link. Please try again.');
      } else {
        setIsSent(true);
      }
    } catch {
      setError('An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSent) {
    return (
      <div className="text-center space-y-4 py-4">
        <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
        <div>
          <p className="text-foreground font-medium">Check your email</p>
          <p className="text-sm text-muted-foreground mt-1">
            We sent a magic link to <strong>{email}</strong>
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            The link expires in 15 minutes.
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setIsSent(false);
            setEmail('');
          }}
        >
          Use a different email
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
      <Button
        type="submit"
        variant="secondary"
        className="w-full"
        disabled={isLoading || !email}
      >
        <Mail className="h-4 w-4 mr-2" />
        {isLoading ? 'Sending...' : 'Send Magic Link'}
      </Button>
    </form>
  );
}
