import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { SYSTEM_PROMPT, DEFAULT_MODEL } from '@/config/constants';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function generateChatResponse(
  messages: ChatMessage[],
  model: string = DEFAULT_MODEL
) {
  const result = streamText({
    model: openai(model),
    system: SYSTEM_PROMPT,
    messages,
  });

  return result;
}
