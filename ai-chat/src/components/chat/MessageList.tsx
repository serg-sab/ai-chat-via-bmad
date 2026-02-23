'use client';

import { useEffect, useRef } from 'react';
import { ChatMessage } from './ChatMessage';
import type { ChatMessage as ChatMessageType } from '@/types';

interface MessageListProps {
  messages: ChatMessageType[];
  isStreaming?: boolean;
  onRegenerate?: () => void;
}

export function MessageList({ messages, isStreaming = false, onRegenerate }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStreaming]);

  if (messages.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-foreground">AI Chat</h2>
          <p className="mt-2 text-muted-foreground">
            Start a conversation by sending a message below.
          </p>
        </div>
      </div>
    );
  }

  const lastAssistantIndex = messages.map((m, i) => ({ role: m.role, index: i }))
    .filter((m) => m.role === 'assistant')
    .pop()?.index;

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="mx-auto max-w-3xl space-y-6 p-4">
        {messages.map((message, index) => (
          <ChatMessage
            key={message.id}
            id={message.id}
            role={message.role}
            content={message.content}
            isStreaming={isStreaming && index === messages.length - 1 && message.role === 'assistant'}
            isLastAssistant={index === lastAssistantIndex}
            onRegenerate={onRegenerate}
          />
        ))}
        <div ref={bottomRef} aria-hidden="true" />
      </div>
    </div>
  );
}
