import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { SYSTEM_PROMPT, DEFAULT_MODEL, MAX_CONTEXT_LENGTH } from '@/config/constants';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

function truncateMessages(messages: Message[], maxTokens: number = MAX_CONTEXT_LENGTH): Message[] {
  // Simple token estimation: ~4 chars per token
  const estimateTokens = (text: string) => Math.ceil(text.length / 4);
  
  let totalTokens = 0;
  const truncated: Message[] = [];
  
  // Always include the most recent messages, working backwards
  for (let i = messages.length - 1; i >= 0; i--) {
    const msgTokens = estimateTokens(messages[i].content);
    if (totalTokens + msgTokens > maxTokens && truncated.length > 0) {
      break;
    }
    totalTokens += msgTokens;
    truncated.unshift(messages[i]);
  }
  
  return truncated;
}

export async function POST(req: Request) {
  try {
    const { messages, model = DEFAULT_MODEL } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(
        JSON.stringify({ error: { code: 'VALIDATION_ERROR', message: 'Messages are required' } }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Truncate messages if they exceed context window
    const truncatedMessages = truncateMessages(messages);

    const result = streamText({
      model: openai(model),
      system: SYSTEM_PROMPT,
      messages: truncatedMessages,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response(
      JSON.stringify({ error: { code: 'LLM_ERROR', message: 'Failed to generate response' } }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
