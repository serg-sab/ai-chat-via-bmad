'use client';

import { useState, useCallback } from 'react';
import { ChatContainer } from './ChatContainer';
import { Sidebar } from '@/components/layout/Sidebar';
import { useUIStore } from '@/stores/uiStore';

interface ChatPageProps {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
  } | null;
}

export function ChatPage({ user }: ChatPageProps) {
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const { sidebarOpen } = useUIStore();
  const isAuthenticated = !!user;

  const handleSelectConversation = useCallback((id: string | null) => {
    setCurrentConversationId(id);
  }, []);

  return (
    <div className="relative flex flex-1 overflow-hidden">
      <Sidebar
        currentConversationId={currentConversationId}
        onSelectConversation={handleSelectConversation}
        isAuthenticated={isAuthenticated}
      />
      <div
        className={`flex-1 transition-all duration-200 ${
          isAuthenticated && sidebarOpen ? 'md:ml-72' : ''
        }`}
      >
        <ChatContainer
          conversationId={currentConversationId}
          userId={user?.id ?? null}
          onConversationCreated={handleSelectConversation}
        />
      </div>
    </div>
  );
}
