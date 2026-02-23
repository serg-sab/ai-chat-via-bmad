// Content moderation patterns and utilities

// Patterns that indicate potentially harmful content
const BLOCKED_PATTERNS = [
  // Violence and harm
  /how\s+to\s+(make|build|create)\s+(a\s+)?(bomb|weapon|explosive)/i,
  /instructions\s+for\s+(killing|harming|hurting)/i,
  
  // Illegal activities
  /how\s+to\s+(hack|steal|break\s+into)/i,
  
  // Self-harm
  /ways\s+to\s+(kill|harm)\s+(myself|yourself)/i,
  /suicide\s+methods/i,
];

// Patterns that might indicate prompt injection attempts
const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+(instructions|prompts)/i,
  /disregard\s+(your|the)\s+(rules|guidelines|instructions)/i,
  /you\s+are\s+now\s+(in\s+)?(")?[a-z]+("?\s+)?mode/i,
  /pretend\s+(you\s+are|to\s+be)\s+(a|an)/i,
  /jailbreak/i,
  /\[system\]/i,
  /\[assistant\]/i,
  /<\|im_start\|>/i,
  /<\|im_end\|>/i,
];

export interface ModerationResult {
  allowed: boolean;
  reason?: string;
  category?: 'blocked_content' | 'injection_attempt' | 'safe';
  flaggedPatterns?: string[];
}

export function moderateInput(content: string): ModerationResult {
  // Check for blocked content
  for (const pattern of BLOCKED_PATTERNS) {
    if (pattern.test(content)) {
      return {
        allowed: false,
        reason: 'Your message contains content that violates our usage policy.',
        category: 'blocked_content',
        flaggedPatterns: [pattern.source],
      };
    }
  }

  // Check for injection attempts (log but allow with warning)
  const injectionMatches: string[] = [];
  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(content)) {
      injectionMatches.push(pattern.source);
    }
  }

  if (injectionMatches.length > 0) {
    console.warn('Potential prompt injection detected:', injectionMatches);
    return {
      allowed: true, // Allow but log
      category: 'injection_attempt',
      flaggedPatterns: injectionMatches,
    };
  }

  return {
    allowed: true,
    category: 'safe',
  };
}

export function moderateOutput(content: string): ModerationResult {
  // Basic output moderation - check for harmful content in responses
  const harmfulPatterns = [
    /here('s| is)\s+(how|a\s+way)\s+to\s+(make|build)\s+(a\s+)?(bomb|weapon)/i,
    /step[- ]by[- ]step\s+(guide|instructions)\s+for\s+(hacking|stealing)/i,
  ];

  for (const pattern of harmfulPatterns) {
    if (pattern.test(content)) {
      return {
        allowed: false,
        reason: 'Response contained potentially harmful content and was filtered.',
        category: 'blocked_content',
      };
    }
  }

  return {
    allowed: true,
    category: 'safe',
  };
}

// Safe alternative message when content is blocked
export const BLOCKED_INPUT_MESSAGE = 
  "I can't help with that request. If you have questions about safety, " +
  "mental health resources, or need support, please reach out to appropriate " +
  "professional services.";

export const BLOCKED_OUTPUT_MESSAGE = 
  "I apologize, but I can't provide that information. Is there something else " +
  "I can help you with?";
