'use client';

import { useState } from 'react';
import { Search, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ConversationItem } from './ConversationItem';
import { useConversations, useCreateConversation, useUpdateConversation, useDeleteConversation } from '@/hooks/useConversations';
import { Spinner } from '@/components/ui/Spinner';
import type { Conversation } from '@/lib/db/schema';

interface ConversationListProps {
  currentConversationId: string | null;
  onSelectConversation: (id: string | null) => void;
}

export function ConversationList({ currentConversationId, onSelectConversation }: ConversationListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [deletedId, setDeletedId] = useState<string | null>(null);
  const [undoTimeout, setUndoTimeout] = useState<NodeJS.Timeout | null>(null);

  const { data: conversations, isLoading } = useConversations();
  const createMutation = useCreateConversation();
  const updateMutation = useUpdateConversation();
  const deleteMutation = useDeleteConversation();

  const handleNewConversation = async () => {
    const conversation = await createMutation.mutateAsync({});
    onSelectConversation(conversation.id);
  };

  const handleRename = (id: string, title: string) => {
    updateMutation.mutate({ id, title });
  };

  const handleDelete = (id: string) => {
    // Soft delete with undo
    setDeletedId(id);
    
    const timeout = setTimeout(() => {
      deleteMutation.mutate(id);
      setDeletedId(null);
      if (currentConversationId === id) {
        onSelectConversation(null);
      }
    }, 5000);
    
    setUndoTimeout(timeout);
  };

  const handleUndo = () => {
    if (undoTimeout) {
      clearTimeout(undoTimeout);
      setUndoTimeout(null);
    }
    setDeletedId(null);
  };

  const filteredConversations = conversations?.filter((c) => {
    if (c.id === deletedId) return false;
    if (!searchQuery) return true;
    return c.title?.toLowerCase().includes(searchQuery.toLowerCase());
  });

  // Group conversations by date
  const groupedConversations = filteredConversations?.reduce((groups, conv) => {
    const date = new Date(conv.updatedAt);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    let group: string;
    if (diffDays === 0) group = 'Today';
    else if (diffDays === 1) group = 'Yesterday';
    else if (diffDays < 7) group = 'Previous 7 Days';
    else if (diffDays < 30) group = 'Previous 30 Days';
    else group = 'Older';

    if (!groups[group]) groups[group] = [];
    groups[group].push(conv);
    return groups;
  }, {} as Record<string, Conversation[]>);

  return (
    <div className="flex h-full flex-col">
      {/* New Chat Button */}
      <div className="p-3">
        <Button
          onClick={handleNewConversation}
          disabled={createMutation.isPending}
          className="w-full justify-start"
          variant="secondary"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Chat
        </Button>
      </div>

      {/* Search */}
      <div className="px-3 pb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-border bg-background pl-9 pr-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto px-3">
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Spinner />
          </div>
        ) : !filteredConversations?.length ? (
          <p className="text-center text-sm text-muted-foreground py-8">
            {searchQuery ? 'No conversations found' : 'No conversations yet'}
          </p>
        ) : (
          <div className="space-y-4">
            {groupedConversations && Object.entries(groupedConversations).map(([group, convs]) => (
              <div key={group}>
                <p className="text-xs font-medium text-muted-foreground mb-2 px-2">
                  {group}
                </p>
                <div className="space-y-1">
                  {convs.map((conversation) => (
                    <ConversationItem
                      key={conversation.id}
                      conversation={conversation}
                      isActive={conversation.id === currentConversationId}
                      onClick={() => onSelectConversation(conversation.id)}
                      onRename={(title) => handleRename(conversation.id, title)}
                      onDelete={() => handleDelete(conversation.id)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Undo Toast */}
      {deletedId && (
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-lg bg-foreground text-background px-4 py-3 shadow-lg">
          <span className="text-sm">Conversation deleted</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleUndo}
            className="text-background hover:text-background hover:bg-white/20"
          >
            Undo
          </Button>
        </div>
      )}
    </div>
  );
}
