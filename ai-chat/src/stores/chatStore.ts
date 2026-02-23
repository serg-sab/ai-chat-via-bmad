import { create } from 'zustand';

interface ChatStore {
  currentConversationId: string | null;
  isStreaming: boolean;
  setCurrentConversation: (id: string | null) => void;
  startStreaming: () => void;
  stopStreaming: () => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  currentConversationId: null,
  isStreaming: false,
  setCurrentConversation: (id) => set({ currentConversationId: id }),
  startStreaming: () => set({ isStreaming: true }),
  stopStreaming: () => set({ isStreaming: false }),
}));
