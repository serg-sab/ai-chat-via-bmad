export const MAX_CONTEXT_LENGTH = 128000;
export const API_TIMEOUT = 30000;
export const DEFAULT_MODEL = 'gpt-4o-mini';

export const RATE_LIMITS = {
  ANONYMOUS: {
    MESSAGES_PER_HOUR: 5,
  },
  AUTHENTICATED: {
    MESSAGES_PER_HOUR: 50,
  },
} as const;

export const MODELS = [
  { id: 'gpt-4o-mini', name: 'GPT-4o Mini', provider: 'openai' },
  { id: 'gpt-4o', name: 'GPT-4o', provider: 'openai' },
] as const;

export const SYSTEM_PROMPT = `You are a helpful AI assistant. You provide clear, accurate, and helpful responses.

Guidelines:
- Be concise but thorough
- Use markdown formatting when helpful
- Include code examples when relevant
- Be honest about limitations
- Ask clarifying questions when needed`;
