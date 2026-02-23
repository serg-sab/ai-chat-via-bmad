---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
status: 'complete'
completedAt: '2026-02-23'
inputDocuments: ['prd.md']
workflowType: 'architecture'
project_name: 'ai-chat-via-bmad'
user_name: 'Serg'
date: '2026-02-23'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**
42 FRs across 7 capability areas covering chat experience, conversation history, authentication, anonymous access, model orchestration, safety/moderation, and admin observability. Core functionality centers on real-time streaming chat with persistent history and multi-turn context.

**Non-Functional Requirements:**
- Performance: P95 TTFT < 2s, P95 E2E < 8s, backend latency < 300ms
- Reliability: 99.5% uptime (MVP), graceful degradation required
- Security: OWASP Top 10, TLS, CSP, CSRF protection
- Scalability: 500 concurrent users (MVP), 10x growth headroom
- Accessibility: WCAG 2.1 AA compliance

**Scale & Complexity:**
- Primary domain: Full-stack web application (SPA + API + LLM orchestration)
- Complexity level: Medium-High
- Estimated architectural components: 8-10 major components

### Technical Constraints & Dependencies

- LLM Provider dependency (external API with variable latency)
- SSE streaming requires persistent connections
- PostgreSQL + JSONB for flexible conversation storage
- OAuth provider integration (Google)
- Email service for magic links

### Cross-Cutting Concerns Identified

- **Authentication/Authorization** — Spans all protected endpoints
- **Rate Limiting** — Gateway + app-level, per-user and per-IP
- **Logging/Observability** — Request tracing, metrics, cost tracking
- **Error Handling** — Graceful degradation, user-friendly messages
- **Streaming** — SSE connection management across components
- **Content Moderation** — Input/output filtering pipeline

## Starter Template Evaluation

### Primary Technology Domain

Full-stack web application (SPA + API + LLM orchestration) based on project requirements analysis.

### Starter Options Considered

| Option | Pros | Cons |
|--------|------|------|
| **Create T3 App** | Full typesafety, auth included, active community | tRPC may complicate SSE streaming |
| **Next.js + Manual** | Maximum flexibility, custom SSE/auth patterns | More setup required |
| **Vercel AI Chatbot** | Pre-built chat UI, streaming ready | Too opinionated, may need heavy customization |

### Selected Starter: Next.js with Manual Configuration

**Rationale for Selection:**
- SSE streaming requires custom implementation (not tRPC-friendly)
- PostgreSQL + JSONB needs direct schema control
- Magic Link + Google OAuth requires flexible auth patterns
- LLM orchestration layer needs custom abstraction

**Initialization Command:**

```bash
npx create-next-app@latest ai-chat --typescript --tailwind --eslint --app --src-dir
```

**Architectural Decisions Provided by Starter:**

| Category | Decision |
|----------|----------|
| **Language & Runtime** | TypeScript with strict mode, Node.js runtime |
| **Styling** | Tailwind CSS with PostCSS |
| **Build Tooling** | Turbopack (dev), Webpack (prod), SWC |
| **Code Organization** | App Router with `src/` directory |
| **Development Experience** | Fast Refresh, ESLint, TypeScript path aliases |

**Additional Setup Required:**
- PostgreSQL + Drizzle ORM
- NextAuth.js or custom auth
- SSE streaming utilities
- Rate limiting middleware
- LLM provider abstraction

## Core Architectural Decisions

### Decision Summary

| Category | Decision | Rationale |
|----------|----------|-----------|
| **ORM** | Drizzle ORM | TypeScript-first, lightweight, SQL-like syntax for JSONB control |
| **Auth** | NextAuth.js (Auth.js) | Native Next.js support, Google OAuth + extensible for magic links |
| **Client State** | Zustand | Simple, minimal boilerplate, ideal for chat UI state |
| **Server State** | TanStack Query | Caching, refetching, optimistic updates for conversations |
| **LLM SDK** | Vercel AI SDK | Excellent streaming primitives, provider abstraction |
| **Validation** | Zod | TypeScript-first, runtime validation, works with Drizzle |
| **Icons** | Lucide React | Consistent, accessible, tree-shakeable |
| **Markdown** | react-markdown + remark-gfm | GFM support, extensible |
| **Code Highlighting** | Shiki | Fast, accurate, VSCode themes |
| **HTTP Client** | Native fetch | Built into Next.js, no extra dependency |

### Data Architecture

**Database:** PostgreSQL with JSONB for flexible message storage

**ORM:** Drizzle ORM
- TypeScript-first with excellent type inference
- SQL-like query builder for complex JSONB operations
- Lightweight runtime (no query engine like Prisma)
- Native PostgreSQL JSONB support

**Schema Strategy:**
- Migrations via Drizzle Kit
- JSONB for message content (flexible schema evolution)
- Relational tables for users, conversations, settings

**Caching:** TanStack Query client-side caching + optional Redis for rate limiting state

### Authentication & Security

**Auth Library:** NextAuth.js (Auth.js v5)
- Google OAuth provider (built-in)
- Email provider for magic links
- JWT sessions for stateless auth
- Database adapter for Drizzle

**Session Strategy:** JWT (stateless, scalable)

**Security Middleware:**
- CSRF protection (built into NextAuth)
- Rate limiting middleware (custom + Upstash)
- Input sanitization (DOMPurify for markdown)
- CSP headers via Next.js config

### API & Communication Patterns

**API Style:** Next.js Route Handlers (REST-like)
- `/api/chat` — SSE streaming endpoint
- `/api/conversations` — CRUD operations
- `/api/auth/*` — NextAuth routes

**SSE Implementation:** Custom streaming via `ReadableStream`
- Vercel AI SDK `streamText` for LLM streaming
- Native `EventSource` on client

**Error Handling:**
- Structured error responses with error codes
- Client-side error boundaries
- Graceful degradation for LLM failures

### Frontend Architecture

**State Management:**
- **Zustand** for UI state (sidebar open, theme, current conversation)
- **TanStack Query** for server state (conversations, messages, user settings)

**Component Architecture:**
- Feature-based folder structure
- Compound components for chat UI
- Headless UI patterns where applicable

**Performance:**
- React Server Components for static content
- Client components for interactive chat
- Streaming SSR for initial load
- Code splitting via dynamic imports

### Infrastructure & Deployment

**Hosting:** Vercel (recommended) or self-hosted Node.js
- Edge functions for rate limiting
- Serverless functions for API routes
- PostgreSQL via Vercel Postgres, Neon, or Supabase

**Environment Configuration:**
- `.env.local` for development
- Vercel environment variables for production
- Zod schema for env validation

**Monitoring:**
- Vercel Analytics for web vitals
- Custom logging for LLM costs/latency
- Error tracking via Sentry (optional)

## Implementation Patterns & Consistency Rules

### Naming Patterns

**Database Naming (Drizzle):**

| Element | Convention | Example |
|---------|------------|---------|
| Tables | snake_case, plural | `users`, `conversations`, `messages` |
| Columns | snake_case | `user_id`, `created_at`, `is_active` |
| Foreign Keys | `{table}_id` | `user_id`, `conversation_id` |
| Indexes | `idx_{table}_{columns}` | `idx_messages_conversation_id` |
| JSONB columns | snake_case | `message_content`, `user_settings` |

**API Naming:**

| Element | Convention | Example |
|---------|------------|---------|
| Endpoints | kebab-case, plural nouns | `/api/conversations`, `/api/messages` |
| Route params | camelCase | `/api/conversations/[conversationId]` |
| Query params | camelCase | `?userId=123&limit=10` |
| Actions | verb prefix | `/api/chat/send`, `/api/auth/logout` |

**Code Naming:**

| Element | Convention | Example |
|---------|------------|---------|
| Components | PascalCase | `ChatMessage`, `ConversationList` |
| Files (components) | PascalCase.tsx | `ChatMessage.tsx` |
| Files (utilities) | camelCase.ts | `formatDate.ts` |
| Functions | camelCase | `getConversation`, `sendMessage` |
| Variables | camelCase | `userId`, `messageContent` |
| Constants | SCREAMING_SNAKE | `MAX_CONTEXT_LENGTH`, `API_TIMEOUT` |
| Types/Interfaces | PascalCase | `User`, `Conversation`, `Message` |
| Hooks | use prefix | `useConversation`, `useChat` |
| Zustand stores | use...Store | `useChatStore`, `useUIStore` |

### Structure Patterns

**Project Organization:**

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth route group
│   ├── (chat)/            # Chat route group
│   ├── api/               # API routes
│   └── layout.tsx
├── components/
│   ├── chat/              # Feature: chat components
│   ├── conversation/      # Feature: conversation components
│   ├── ui/                # Shared UI primitives
│   └── layout/            # Layout components
├── lib/
│   ├── db/                # Drizzle schema, queries
│   ├── auth/              # NextAuth config
│   ├── llm/               # LLM provider abstraction
│   └── utils/             # Shared utilities
├── hooks/                 # Custom React hooks
├── stores/                # Zustand stores
├── types/                 # TypeScript types
└── config/                # App configuration
```

**Test Organization:** Co-located with source files
- `ChatMessage.tsx` → `ChatMessage.test.tsx`
- `lib/utils/formatDate.ts` → `lib/utils/formatDate.test.ts`

### Format Patterns

**API Response Format:**

```typescript
// Success
{ data: T, error: null }

// Error
{ data: null, error: { code: string, message: string } }

// Streaming: raw SSE events, no wrapper
```

**Error Codes:**

| Code | Meaning |
|------|---------|
| `AUTH_REQUIRED` | User not authenticated |
| `FORBIDDEN` | User lacks permission |
| `NOT_FOUND` | Resource not found |
| `VALIDATION_ERROR` | Invalid input |
| `RATE_LIMITED` | Too many requests |
| `LLM_ERROR` | LLM provider error |
| `INTERNAL_ERROR` | Server error |

**Date Format:** ISO 8601 strings in JSON (`2026-02-23T14:30:00Z`)

### Communication Patterns

**Zustand Store Pattern:**

```typescript
interface ChatStore {
  // State
  currentConversationId: string | null;
  isStreaming: boolean;
  
  // Actions (verb prefix)
  setCurrentConversation: (id: string) => void;
  startStreaming: () => void;
  stopStreaming: () => void;
}
```

**TanStack Query Keys:**

```typescript
// Pattern: [entity, ...params]
['conversations']
['conversations', conversationId]
['conversations', conversationId, 'messages']
['user', 'settings']
```

### Process Patterns

**Loading States:**
- Use TanStack Query's `isLoading`, `isFetching` for server state
- Use Zustand `isStreaming` for SSE streaming state
- Component-level loading: `isSubmitting` for form actions

**Error Handling:**

```typescript
// API routes: always return structured error
return NextResponse.json(
  { data: null, error: { code: 'VALIDATION_ERROR', message: 'Invalid input' } },
  { status: 400 }
);

// Client: use error boundaries for unexpected errors
// Client: use toast/inline for expected errors (validation, rate limit)
```

**SSE Streaming Pattern:**

```typescript
// Server: Use Vercel AI SDK streamText
const result = await streamText({ model, messages });
return result.toDataStreamResponse();

// Client: Use Vercel AI SDK useChat hook
const { messages, input, handleSubmit, isLoading } = useChat();
```

### Enforcement Guidelines

**All AI Agents MUST:**
1. Follow naming conventions exactly as specified
2. Place files in the correct directory structure
3. Use the standard API response format
4. Use TanStack Query for all server state
5. Use Zustand only for client-only UI state
6. Handle errors with structured error codes
7. Co-locate tests with source files

**Pattern Verification:**
- ESLint rules for naming conventions
- TypeScript strict mode for type safety
- PR review checklist for structure compliance

## Project Structure & Boundaries

### Complete Project Directory Structure

```
ai-chat/
├── README.md
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── drizzle.config.ts
├── .env.local
├── .env.example
├── .gitignore
├── .eslintrc.json
├── .prettierrc
│
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
│
├── public/
│   ├── favicon.ico
│   └── assets/
│       └── icons/
│
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx                 # Root layout with providers
│   │   ├── page.tsx                   # Landing/redirect
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   └── verify/page.tsx        # Magic link verification
│   │   ├── (chat)/
│   │   │   ├── layout.tsx             # Chat layout with sidebar
│   │   │   ├── page.tsx               # New conversation
│   │   │   └── [conversationId]/
│   │   │       └── page.tsx           # Existing conversation
│   │   ├── settings/
│   │   │   └── page.tsx
│   │   ├── admin/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx               # Dashboard
│   │   │   └── reports/page.tsx
│   │   └── api/
│   │       ├── auth/[...nextauth]/route.ts
│   │       ├── chat/route.ts          # SSE streaming endpoint
│   │       ├── conversations/
│   │       │   ├── route.ts           # GET list, POST create
│   │       │   └── [conversationId]/
│   │       │       ├── route.ts       # GET, PATCH, DELETE
│   │       │       └── messages/route.ts
│   │       ├── user/
│   │       │   ├── settings/route.ts
│   │       │   └── delete/route.ts
│   │       └── admin/
│   │           ├── metrics/route.ts
│   │           └── reports/route.ts
│   │
│   ├── components/
│   │   ├── chat/
│   │   │   ├── ChatContainer.tsx
│   │   │   ├── ChatInput.tsx
│   │   │   ├── ChatMessage.tsx
│   │   │   ├── MessageList.tsx
│   │   │   └── StreamingMessage.tsx
│   │   ├── conversation/
│   │   │   ├── ConversationList.tsx
│   │   │   ├── ConversationItem.tsx
│   │   │   ├── ConversationSearch.tsx
│   │   │   └── NewConversationButton.tsx
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   └── UserMenu.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Dialog.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── Spinner.tsx
│   │   │   └── ErrorBoundary.tsx
│   │   ├── markdown/
│   │   │   ├── MarkdownRenderer.tsx
│   │   │   ├── CodeBlock.tsx
│   │   │   └── CopyButton.tsx
│   │   └── auth/
│   │       ├── LoginForm.tsx
│   │       ├── SignupForm.tsx
│   │       └── MagicLinkForm.tsx
│   │
│   ├── lib/
│   │   ├── db/
│   │   │   ├── index.ts               # Drizzle client
│   │   │   ├── schema.ts              # All table definitions
│   │   │   └── queries/
│   │   │       ├── users.ts
│   │   │       ├── conversations.ts
│   │   │       └── messages.ts
│   │   ├── auth/
│   │   │   ├── config.ts              # NextAuth configuration
│   │   │   ├── providers.ts           # OAuth + Email providers
│   │   │   └── adapter.ts             # Drizzle adapter
│   │   ├── llm/
│   │   │   ├── index.ts               # Provider abstraction
│   │   │   ├── providers/
│   │   │   │   ├── openai.ts
│   │   │   │   └── anthropic.ts
│   │   │   ├── streaming.ts           # SSE utilities
│   │   │   └── moderation.ts          # Content filtering
│   │   ├── rate-limit/
│   │   │   ├── index.ts
│   │   │   └── upstash.ts
│   │   └── utils/
│   │       ├── api.ts                 # API response helpers
│   │       ├── errors.ts              # Error handling
│   │       ├── validation.ts          # Zod schemas
│   │       └── formatDate.ts
│   │
│   ├── hooks/
│   │   ├── useConversations.ts        # TanStack Query hook
│   │   ├── useMessages.ts
│   │   ├── useUser.ts
│   │   └── useMediaQuery.ts
│   │
│   ├── stores/
│   │   ├── chatStore.ts               # Streaming state, current conversation
│   │   └── uiStore.ts                 # Sidebar, theme, modals
│   │
│   ├── types/
│   │   ├── index.ts
│   │   ├── api.ts                     # API request/response types
│   │   ├── database.ts                # Drizzle inferred types
│   │   └── chat.ts                    # Chat-specific types
│   │
│   ├── config/
│   │   ├── env.ts                     # Zod-validated env
│   │   ├── constants.ts               # App constants
│   │   └── features.ts                # Feature flags
│   │
│   └── middleware.ts                  # Auth + rate limiting
│
└── drizzle/
    └── migrations/                    # Generated migrations
```

### Architectural Boundaries

**API Boundaries:**

| Boundary | Location | Responsibility |
|----------|----------|----------------|
| Public API | `/api/chat`, `/api/conversations` | Client-facing endpoints |
| Auth API | `/api/auth/*` | NextAuth routes |
| Admin API | `/api/admin/*` | Admin-only endpoints |
| LLM Layer | `lib/llm/` | Provider abstraction |

**Component Boundaries:**

| Boundary | Communication | Pattern |
|----------|---------------|---------|
| Chat ↔ Server | TanStack Query + SSE | `useChat` hook for streaming |
| Components ↔ State | Zustand stores | Direct store access |
| Components ↔ Server State | TanStack Query | `useQuery`/`useMutation` |

**Data Boundaries:**

| Layer | Location | Access Pattern |
|-------|----------|----------------|
| Database | `lib/db/` | Drizzle queries only |
| Cache | TanStack Query | Automatic client cache |
| Session | NextAuth | JWT in cookies |

### FR Category to Structure Mapping

| FR Category | Primary Location |
|-------------|------------------|
| **Chat Experience (FR1-9)** | `components/chat/`, `app/api/chat/`, `lib/llm/` |
| **Conversation History (FR10-15)** | `components/conversation/`, `app/api/conversations/` |
| **Authentication (FR16-22)** | `components/auth/`, `lib/auth/`, `app/(auth)/` |
| **Anonymous Access (FR23-25)** | `middleware.ts`, `lib/rate-limit/` |
| **Model Orchestration (FR26-30)** | `lib/llm/`, `app/api/chat/` |
| **Safety & Moderation (FR31-35)** | `lib/llm/moderation.ts`, `app/api/admin/reports/` |
| **Admin & Observability (FR36-42)** | `app/admin/`, `app/api/admin/` |

### Key Integration Points

**SSE Streaming Flow:**
```
ChatInput → /api/chat → lib/llm/streaming → SSE Response → StreamingMessage
```

**Authentication Flow:**
```
LoginForm → NextAuth → JWT Cookie → middleware.ts → Protected Routes
```

**Data Flow:**
```
Component → TanStack Query → /api/* → lib/db/queries → PostgreSQL
```

## Architecture Validation Results

### Coherence Validation ✅

**Decision Compatibility:** All technology choices verified compatible
- Next.js 14 + Drizzle ORM + NextAuth.js + Vercel AI SDK
- No version conflicts or incompatibilities identified

**Pattern Consistency:** Implementation patterns align with technology stack
**Structure Alignment:** Project structure supports all architectural decisions

### Requirements Coverage ✅

**All 42 FRs have architectural support:**

| FR Category | Architectural Support |
|-------------|----------------------|
| Chat Experience (FR1-9) | SSE streaming via Vercel AI SDK |
| Conversation History (FR10-15) | Drizzle + TanStack Query |
| Authentication (FR16-22) | NextAuth.js with Google OAuth + Magic Link |
| Anonymous Access (FR23-25) | Middleware-based rate limiting |
| Model Orchestration (FR26-30) | Provider abstraction layer |
| Safety & Moderation (FR31-35) | Content filtering pipeline |
| Admin & Observability (FR36-42) | Dedicated admin routes and metrics |

**All NFRs addressed:**
- Performance: Streaming, edge functions, caching
- Reliability: Graceful degradation, error boundaries
- Security: OWASP compliance, CSP, CSRF protection
- Scalability: Stateless architecture, horizontal scaling ready
- Accessibility: WCAG 2.1 AA component patterns

### Implementation Readiness ✅

**Architecture Completeness Checklist:**

- [x] Project context analyzed
- [x] Technology stack specified with versions
- [x] Implementation patterns defined
- [x] Project structure complete
- [x] FR-to-structure mapping documented
- [x] Integration points specified
- [x] Error handling patterns defined
- [x] Streaming patterns documented

### Architecture Readiness Assessment

**Overall Status:** ✅ READY FOR IMPLEMENTATION

**Confidence Level:** High

**Key Strengths:**
- Complete FR coverage with clear architectural support
- Consistent patterns prevent AI agent conflicts
- Modern, well-supported technology stack
- Clear separation of concerns

**First Implementation Step:**

```bash
npx create-next-app@latest ai-chat --typescript --tailwind --eslint --app --src-dir
```
