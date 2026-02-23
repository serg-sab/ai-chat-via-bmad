'use client';

import { PanelLeftClose, PanelLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ConversationList } from '@/components/conversation/ConversationList';
import { useUIStore } from '@/stores/uiStore';

interface SidebarProps {
  currentConversationId: string | null;
  onSelectConversation: (id: string | null) => void;
  isAuthenticated: boolean;
}

export function Sidebar({ currentConversationId, onSelectConversation, isAuthenticated }: SidebarProps) {
  const { sidebarOpen, toggleSidebar } = useUIStore();

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      {/* Toggle button when sidebar is closed */}
      {!sidebarOpen && (
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="fixed left-4 top-16 z-30"
          aria-label="Open sidebar"
        >
          <PanelLeft className="h-5 w-5" />
        </Button>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-14 z-20 h-[calc(100vh-3.5rem)] w-72 border-r border-border bg-background transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-3 py-2">
            <span className="text-sm font-medium text-foreground">Conversations</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              className="h-8 w-8"
              aria-label="Close sidebar"
            >
              <PanelLeftClose className="h-4 w-4" />
            </Button>
          </div>

          {/* Conversation List */}
          <div className="relative flex-1">
            <ConversationList
              currentConversationId={currentConversationId}
              onSelectConversation={onSelectConversation}
            />
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-10 bg-black/50 md:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
}
