'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';
import { SignupPrompt } from './SignupPrompt';
import { RateLimitWarning } from './RateLimitWarning';
import type { ChatMessage } from '@/types';

interface RateLimitStatus {
  remaining: number;
  limit: number;
  resetAt: string;
  isAuthenticated: boolean;
}

interface ChatContainerProps {
  conversationId?: string | null;
  userId?: string | null;
  onConversationCreated?: (id: string) => void;
}

export function ChatContainer({ conversationId, userId, onConversationCreated }: ChatContainerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [rateLimitStatus, setRateLimitStatus] = useState<RateLimitStatus | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const currentConversationIdRef = useRef<string | null>(conversationId ?? null);

  // Fetch rate limit status
  useEffect(() => {
    const fetchRateLimitStatus = async () => {
      try {
        const res = await fetch('/api/rate-limit');
        const json = await res.json();
        if (json.data) {
          setRateLimitStatus(json.data);
        }
      } catch (error) {
        console.error('Failed to fetch rate limit status:', error);
      }
    };

    fetchRateLimitStatus();
  }, [messages.length]);

  // Load messages when conversation changes
  useEffect(() => {
    currentConversationIdRef.current = conversationId ?? null;
    
    if (!conversationId) {
      setMessages([]);
      return;
    }

    const loadMessages = async () => {
      try {
        const res = await fetch(`/api/conversations/${conversationId}/messages`);
        const json = await res.json();
        if (json.data) {
          setMessages(json.data.map((m: { id: string; role: string; content: string; createdAt: string }) => ({
            id: m.id,
            role: m.role as 'user' | 'assistant',
            content: m.content,
            createdAt: new Date(m.createdAt),
          })));
        }
      } catch (error) {
        console.error('Failed to load messages:', error);
      }
    };

    loadMessages();
  }, [conversationId]);

  // Save message to database
  const saveMessage = async (convId: string, role: string, content: string) => {
    try {
      await fetch(`/api/conversations/${convId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, content }),
      });
    } catch (error) {
      console.error('Failed to save message:', error);
    }
  };

  // Create new conversation
  const createConversation = async (): Promise<string | null> => {
    if (!userId) return null;
    try {
      const res = await fetch('/api/conversations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      const json = await res.json();
      if (json.data) {
        currentConversationIdRef.current = json.data.id;
        onConversationCreated?.(json.data.id);
        return json.data.id;
      }
    } catch (error) {
      console.error('Failed to create conversation:', error);
    }
    return null;
  };

  const handleSubmit = useCallback(async (content: string) => {
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // Create conversation if needed (for authenticated users)
    let convId = currentConversationIdRef.current;
    if (!convId && userId) {
      convId = await createConversation();
    }

    // Save user message
    if (convId) {
      saveMessage(convId, 'user', content);
    }

    const assistantMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: '',
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessage]);

    try {
      abortControllerRef.current = new AbortController();

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No reader available');

      const decoder = new TextDecoder();
      let accumulatedContent = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulatedContent += chunk;

        setMessages((prev) => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          if (lastMessage.role === 'assistant') {
            lastMessage.content = accumulatedContent;
          }
          return newMessages;
        });
      }

      // Save assistant message after streaming completes
      if (convId && accumulatedContent) {
        saveMessage(convId, 'assistant', accumulatedContent);
      }
    } catch (error) {
      if ((error as Error).name === 'AbortError') {
        console.log('Request aborted');
      } else {
        console.error('Chat error:', error);
        setMessages((prev) => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          if (lastMessage.role === 'assistant') {
            lastMessage.content = 'Sorry, an error occurred. Please try again.';
          }
          return newMessages;
        });
      }
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  }, [messages, userId, onConversationCreated]);

  const handleStop = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setIsLoading(false);
  }, []);

  const handleRegenerate = useCallback(async () => {
    if (messages.length < 2) return;
    
    // Remove the last assistant message
    const messagesWithoutLast = messages.slice(0, -1);
    setMessages(messagesWithoutLast);
    
    // Find the last user message to regenerate from
    const lastUserMessage = messagesWithoutLast.filter(m => m.role === 'user').pop();
    if (!lastUserMessage) return;

    setIsLoading(true);

    const assistantMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: '',
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessage]);

    try {
      abortControllerRef.current = new AbortController();

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: messagesWithoutLast.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No reader available');

      const decoder = new TextDecoder();
      let accumulatedContent = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulatedContent += chunk;

        setMessages((prev) => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          if (lastMessage.role === 'assistant') {
            lastMessage.content = accumulatedContent;
          }
          return newMessages;
        });
      }
    } catch (error) {
      if ((error as Error).name === 'AbortError') {
        console.log('Request aborted');
      } else {
        console.error('Chat error:', error);
        setMessages((prev) => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          if (lastMessage.role === 'assistant') {
            lastMessage.content = 'Sorry, an error occurred. Please try again.';
          }
          return newMessages;
        });
      }
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  }, [messages]);

  const messageCount = messages.filter(m => m.role === 'user').length;
  const isRateLimited = rateLimitStatus?.remaining === 0;

  return (
    <div className="flex h-full flex-col">
      <MessageList messages={messages} isStreaming={isLoading} onRegenerate={handleRegenerate} />
      
      {/* Signup prompt for anonymous users */}
      {!userId && rateLimitStatus && (
        <SignupPrompt 
          messageCount={messageCount} 
          remaining={rateLimitStatus.remaining} 
          limit={rateLimitStatus.limit} 
        />
      )}
      
      {/* Rate limit warning */}
      {rateLimitStatus && rateLimitStatus.remaining <= 2 && (
        <RateLimitWarning 
          remaining={rateLimitStatus.remaining} 
          limit={rateLimitStatus.limit} 
          resetAt={rateLimitStatus.resetAt} 
        />
      )}
      
      <div className="mx-auto w-full max-w-3xl p-4">
        <ChatInput
          onSubmit={handleSubmit}
          onStop={handleStop}
          isLoading={isLoading}
          disabled={isRateLimited}
          placeholder={isRateLimited ? 'Rate limit reached. Please wait...' : undefined}
        />
      </div>
    </div>
  );
}
