'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { Conversation } from '@/lib/db/schema';

const CONVERSATIONS_KEY = ['conversations'];

async function fetchConversations(): Promise<Conversation[]> {
  const res = await fetch('/api/conversations');
  const json = await res.json();
  if (json.error) throw new Error(json.error.message);
  return json.data;
}

async function createConversation(data: { title?: string; model?: string }): Promise<Conversation> {
  const res = await fetch('/api/conversations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (json.error) throw new Error(json.error.message);
  return json.data;
}

async function updateConversation(id: string, data: { title?: string; restore?: boolean }): Promise<Conversation> {
  const res = await fetch(`/api/conversations/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (json.error) throw new Error(json.error.message);
  return json.data;
}

async function deleteConversation(id: string): Promise<void> {
  const res = await fetch(`/api/conversations/${id}`, { method: 'DELETE' });
  const json = await res.json();
  if (json.error) throw new Error(json.error.message);
}

async function searchConversations(query: string): Promise<Conversation[]> {
  const res = await fetch(`/api/conversations/search?q=${encodeURIComponent(query)}`);
  const json = await res.json();
  if (json.error) throw new Error(json.error.message);
  return json.data;
}

export function useConversations() {
  return useQuery({
    queryKey: CONVERSATIONS_KEY,
    queryFn: fetchConversations,
  });
}

export function useCreateConversation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: createConversation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CONVERSATIONS_KEY });
    },
  });
}

export function useUpdateConversation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, ...data }: { id: string; title?: string; restore?: boolean }) =>
      updateConversation(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CONVERSATIONS_KEY });
    },
  });
}

export function useDeleteConversation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: deleteConversation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CONVERSATIONS_KEY });
    },
  });
}

export function useSearchConversations(query: string) {
  return useQuery({
    queryKey: ['conversations', 'search', query],
    queryFn: () => searchConversations(query),
    enabled: query.length > 0,
  });
}
