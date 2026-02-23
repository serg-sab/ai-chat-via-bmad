'use client';

import { signOut } from 'next-auth/react';
import { UserMenu } from './UserMenu';
import { MessageSquare } from 'lucide-react';

interface HeaderProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  } | null;
}

export function Header({ user }: HeaderProps) {
  const handleSignOut = () => {
    signOut({ callbackUrl: '/' });
  };

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-background px-4">
      <div className="flex items-center gap-2">
        <MessageSquare className="h-6 w-6 text-primary" />
        <span className="text-lg font-semibold text-foreground">AI Chat</span>
      </div>
      <UserMenu user={user} onSignOut={handleSignOut} />
    </header>
  );
}
