'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Shield, MessageSquare, Mail, Calendar, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface User {
  id: string;
  email: string | null;
  name: string | null;
  image: string | null;
  isAdmin: boolean | null;
  theme: string | null;
  defaultModel: string | null;
  dataSharing: boolean | null;
  createdAt: Date;
  updatedAt: Date;
  deletionRequestedAt: Date | null;
}

interface UserDetailProps {
  user: User;
  stats: {
    conversations: number;
    messages: number;
  };
}

export function UserDetail({ user, stats }: UserDetailProps) {
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);

  const handleToggleAdmin = async () => {
    setIsUpdating(true);
    try {
      await fetch(`/api/admin/users/${user.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isAdmin: !user.isAdmin }),
      });
      router.refresh();
    } catch (error) {
      console.error('Failed to update user:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div>
      {/* Back Button */}
      <Link
        href="/admin/users"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Users
      </Link>

      {/* User Header */}
      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center gap-4">
          {user.image ? (
            <img
              src={user.image}
              alt={user.name || 'User'}
              className="h-16 w-16 rounded-full"
            />
          ) : (
            <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center">
              <span className="text-2xl font-bold text-primary-foreground">
                {user.name?.[0] || user.email?.[0] || '?'}
              </span>
            </div>
          )}
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {user.name || 'No name'}
            </h1>
            <p className="text-muted-foreground">{user.email}</p>
            {user.isAdmin && (
              <span className="inline-flex items-center gap-1 text-sm text-primary mt-1">
                <Shield className="h-3 w-3" />
                Admin
              </span>
            )}
          </div>
        </div>
        <Button
          variant={user.isAdmin ? 'secondary' : 'primary'}
          onClick={handleToggleAdmin}
          disabled={isUpdating}
        >
          <Shield className="h-4 w-4 mr-2" />
          {user.isAdmin ? 'Remove Admin' : 'Make Admin'}
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="rounded-lg border border-border bg-muted/30 p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <MessageSquare className="h-4 w-4" />
            <span className="text-sm">Conversations</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{stats.conversations}</p>
        </div>
        <div className="rounded-lg border border-border bg-muted/30 p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <Mail className="h-4 w-4" />
            <span className="text-sm">Messages</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{stats.messages}</p>
        </div>
        <div className="rounded-lg border border-border bg-muted/30 p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <Calendar className="h-4 w-4" />
            <span className="text-sm">Joined</span>
          </div>
          <p className="text-2xl font-bold text-foreground">
            {new Date(user.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* User Details */}
      <div className="rounded-lg border border-border bg-muted/30 p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Account Details</h2>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <dt className="text-sm text-muted-foreground">User ID</dt>
            <dd className="text-foreground font-mono text-sm">{user.id}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Theme</dt>
            <dd className="text-foreground capitalize">{user.theme || 'System'}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Default Model</dt>
            <dd className="text-foreground">{user.defaultModel || 'gpt-4o-mini'}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Data Sharing</dt>
            <dd className="text-foreground">{user.dataSharing ? 'Enabled' : 'Disabled'}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Last Updated</dt>
            <dd className="text-foreground">{new Date(user.updatedAt).toLocaleString()}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Account Status</dt>
            <dd>
              {user.deletionRequestedAt ? (
                <span className="inline-flex items-center gap-1 text-destructive">
                  <Trash2 className="h-3 w-3" />
                  Deletion Requested ({new Date(user.deletionRequestedAt).toLocaleDateString()})
                </span>
              ) : (
                <span className="text-green-500">Active</span>
              )}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
