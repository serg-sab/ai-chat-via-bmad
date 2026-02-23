---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
status: 'complete'
completedAt: '2026-02-23'
inputDocuments: ['prd.md', 'architecture.md']
workflowType: 'ux-design'
project_name: 'ai-chat-via-bmad'
user_name: 'Serg'
date: '2026-02-23'
---

# UX Design Specification: ai-chat-via-bmad

**Author:** Serg
**Date:** 2026-02-23

---

<!-- UX design content will be appended sequentially through collaborative workflow steps -->

## Executive Summary

### Project Vision

Build a reliable, fast AI chat web application that delivers a ChatGPT-like experience with streaming responses, multi-turn context management, and persistent conversation history. Focus on solid execution of proven patterns with clean UX and dependable performance.

### Target Users

**Primary Users:**
- **Anonymous Visitors** — First-time explorers needing frictionless access
- **Logged-in Users** — Regular users managing conversation history
- **Power Users** — Heavy users with long, complex conversations

**Secondary Users:**
- **Admin/Support** — Internal team monitoring metrics and handling incidents

### Key Design Challenges

1. **Streaming Response UX** — Token-by-token display must feel instant and responsive
2. **Conversation Management** — Intuitive sidebar for history, search, and organization
3. **Authentication Transitions** — Seamless anonymous-to-authenticated upgrade
4. **Error Handling** — Graceful degradation for LLM failures, rate limits, network issues
5. **Accessibility** — WCAG 2.1 AA compliance across all interactions

### Design Opportunities

1. **Perceived Performance** — Streaming creates instant response feel even with latency
2. **Focused Interface** — Distraction-free design enhances concentration
3. **Progressive Complexity** — Simple for newcomers, powerful for power users
4. **Dark Mode Excellence** — Chat apps benefit from well-designed dark themes

## Core User Experience

### Defining Experience

The core experience is a **conversation loop**: user types → AI streams response → user reads → user types again. This loop must feel instant, natural, and uninterrupted. The streaming response is the signature interaction — it creates perceived speed and engagement.

### Platform Strategy

| Aspect | Decision |
|--------|----------|
| Primary Platform | Web (responsive) |
| Target Devices | Desktop browsers, mobile browsers |
| Input Method | Keyboard-first, touch-friendly |
| Offline Support | Not required (LLM API dependency) |
| Browser Support | Modern evergreen browsers (Chrome, Firefox, Safari, Edge) |

### Effortless Interactions

**Must be instant and thoughtless:**
- Sending a message (Enter key or button)
- Reading streaming responses (smooth, no jank)
- Starting a new conversation (single action)
- Switching between conversations (sidebar click)
- Copying code from responses (one-click)

**Should feel automatic:**
- Auto-scroll during streaming
- Focus on input after response completes
- Theme follows system preference
- Conversation auto-saves

### Critical Success Moments

1. **First Token Appears** — User sees response begin within 2 seconds
2. **Context Continuity** — AI references earlier messages correctly
3. **History Persistence** — Returning user finds all conversations
4. **Graceful Recovery** — Errors don't lose user's work

### Experience Principles

1. **Instant Feedback** — Every action has immediate visual response
2. **Conversation Focus** — UI disappears, content dominates
3. **Predictable Behavior** — No surprises, consistent patterns
4. **Resilient by Default** — Errors are handled, not shown
5. **Progressive Enhancement** — Works anonymous, better logged-in

## Desired Emotional Response

### Primary Emotional Goals

**Core Feeling:** Capable and efficient — users feel empowered with a reliable AI assistant.

**Supporting Feelings:**
- **Confident** — Clear interface, predictable behavior
- **Focused** — Minimal distractions, content-first design
- **Satisfied** — Tasks complete smoothly, responses are helpful

### Emotional Journey Mapping

| Journey Stage | Target Emotion | UX Support |
|---------------|----------------|------------|
| Discovery | Curious, welcomed | Clean landing, no barriers |
| First interaction | Anticipation, excitement | Immediate response, streaming feedback |
| Core usage | Engaged, productive | Smooth flow, no interruptions |
| Task completion | Accomplished | Clear success states |
| Error recovery | Calm, guided | Friendly messages, clear actions |
| Return visit | Comfortable | Familiar interface, preserved context |

### Micro-Emotions

**Prioritize:**
- Confidence → Clear affordances, consistent patterns
- Trust → Reliable behavior, transparent errors
- Accomplishment → Smooth task completion
- Calm → Gentle transitions, no jarring changes

**Avoid:**
- Frustration → Ensure fast responses, preserve user work
- Confusion → Obvious UI, discoverable features
- Anxiety → Predictable behavior, auto-save everything

### Design Implications

| Emotion | Design Approach |
|---------|-----------------|
| Confidence | Visible system status, clear feedback |
| Trust | Consistent behavior, honest error messages |
| Focus | Minimal chrome, content-dominant layout |
| Calm | Subtle animations, smooth transitions |
| Accomplishment | Satisfying micro-interactions |

### Emotional Design Principles

1. **Transparency** — Always show system state (loading, streaming, error)
2. **Forgiveness** — Auto-save, undo, easy recovery from mistakes
3. **Consistency** — Same patterns everywhere, no surprises
4. **Subtlety** — Animations enhance, never distract
5. **Respect** — Value user's time, no unnecessary steps

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

**ChatGPT:**

| Aspect | Pattern | Applicability |
|--------|---------|---------------|
| Streaming | Token-by-token with cursor | ✅ Core feature |
| Layout | Sidebar + main chat | ✅ Adopt directly |
| Input | Auto-expanding textarea | ✅ Adopt directly |
| History | Chronological conversation list | ✅ Adopt directly |
| Code | Syntax highlighting + copy | ✅ Adopt directly |

**Claude:**

| Aspect | Pattern | Applicability |
|--------|---------|---------------|
| Typography | Refined markdown rendering | ✅ Adopt |
| Errors | Friendly, actionable messages | ✅ Adopt |
| Long content | Collapsible sections | ⚡ Consider for MVP+ |

**Linear:**

| Aspect | Pattern | Applicability |
|--------|---------|---------------|
| Navigation | Keyboard shortcuts | ⚡ MVP+ feature |
| Search | Instant, fuzzy matching | ✅ Conversation search |
| Transitions | Smooth, 200ms animations | ✅ Adopt |

### Transferable UX Patterns

**Navigation:**
- Collapsible sidebar (mobile: drawer, desktop: persistent)
- Conversation list with search/filter
- New conversation as primary action

**Interaction:**
- Enter to send, Shift+Enter for newline
- Stop generation button during streaming
- Regenerate last response option
- Copy code with single click

**Visual:**
- User messages right-aligned or distinct background
- AI messages with avatar/icon
- Streaming cursor/indicator
- Subtle loading states

### Anti-Patterns to Avoid

| Anti-Pattern | Why Avoid | Alternative |
|--------------|-----------|-------------|
| Modal overload | Interrupts flow | Inline actions, toasts |
| Hidden features | Users miss functionality | Discoverable UI, hints |
| Aggressive animations | Distracting, slow | Subtle 150-200ms transitions |
| Confirmation dialogs | Friction for common actions | Undo instead of confirm |
| Auto-scroll hijacking | Frustrating when reading | Smart scroll (pause on user scroll) |

### Design Inspiration Strategy

**Adopt Directly:**
- ChatGPT's core layout (sidebar + chat)
- Streaming response pattern
- Code block with copy button
- Auto-expanding input textarea

**Adapt for Our Needs:**
- Simplified conversation management (no folders for MVP)
- Mobile-first responsive sidebar
- Cleaner error states with recovery actions

**Avoid:**
- Complex settings panels
- Feature-heavy toolbars
- Nested navigation
- Aggressive onboarding flows

## Design System Foundation

### Design System Choice

**Primary:** Tailwind CSS + shadcn/ui

| Layer | Technology | Purpose |
|-------|------------|---------|
| Styling | Tailwind CSS | Utility-first CSS |
| Components | shadcn/ui | Accessible, customizable components |
| Primitives | Radix UI | Unstyled accessible primitives |
| Icons | Lucide React | Consistent icon set |

### Rationale for Selection

1. **Architecture Alignment** — Tailwind CSS already specified in architecture decisions
2. **Customization** — shadcn/ui components are copied into project, fully customizable
3. **Accessibility** — Radix primitives provide WCAG 2.1 AA compliance out of the box
4. **Performance** — No runtime CSS-in-JS, tree-shakeable components
5. **Developer Experience** — Excellent TypeScript support, great documentation

### Implementation Approach

**Setup:**
```bash
npx shadcn-ui@latest init
```

**Core Components to Install:**
- `button`, `input`, `textarea` — Form elements
- `dialog`, `dropdown-menu` — Overlays
- `toast` — Notifications
- `scroll-area` — Custom scrollbars
- `skeleton` — Loading states

### Customization Strategy

**Design Tokens (tailwind.config.ts):**
```typescript
colors: {
  background: 'hsl(var(--background))',
  foreground: 'hsl(var(--foreground))',
  primary: { DEFAULT: 'hsl(var(--primary))', foreground: '...' },
  muted: { DEFAULT: 'hsl(var(--muted))', foreground: '...' },
  // Chat-specific
  'user-message': 'hsl(var(--user-message))',
  'ai-message': 'hsl(var(--ai-message))',
}
```

**Custom Components Needed:**
- `ChatMessage` — Message bubble with markdown
- `StreamingText` — Token-by-token rendering
- `ConversationItem` — Sidebar list item
- `CodeBlock` — Syntax highlighted code with copy

## Defining Core Interaction

### The Defining Experience

**"Ask a question, watch the AI think and respond in real-time"**

The streaming response is the signature interaction. It creates:
- **Engagement** — Users watch tokens appear, staying focused
- **Perceived speed** — Response feels instant even with latency
- **Intelligence impression** — "Thinking" feels more human

### User Mental Model

Users bring ChatGPT expectations:
- Type message → Press Enter → Watch response stream
- Previous messages inform current response
- Conversations persist across sessions
- No manual save required

**Mental Model Alignment:**
- Match ChatGPT patterns exactly where possible
- Deviate only when clearly better for user

### Success Criteria

| Interaction | Success Indicator |
|-------------|-------------------|
| Send message | Input clears, message appears instantly |
| Wait for response | Typing indicator within 500ms |
| First token | Appears within 2 seconds |
| Streaming | Smooth, no stuttering or freezing |
| Completion | Clear end state, input refocused |
| Error | Friendly message, retry option |

### Experience Mechanics

**1. Initiation:**
- User types in auto-expanding textarea
- Enter sends (Shift+Enter for newline)
- Send button as alternative

**2. Interaction:**
- Message appears in chat immediately (optimistic)
- Typing indicator shows AI is processing
- Tokens stream in real-time
- Stop button available during generation

**3. Feedback:**
- Smooth token-by-token rendering
- Auto-scroll follows new content
- User scroll pauses auto-scroll (smart scroll)
- Streaming cursor indicates ongoing generation

**4. Completion:**
- Cursor disappears when done
- Input field refocuses automatically
- Regenerate option available
- Copy button on AI response

### Novel vs. Established Patterns

**Established (adopt directly):**
- Chat bubble layout
- Streaming text display
- Sidebar conversation list
- Code block with copy

**Our refinements:**
- Smoother streaming (requestAnimationFrame)
- Smarter auto-scroll (pause on user interaction)
- Cleaner error recovery (inline retry)

## Visual Design Foundation

### Color System

**Theme Strategy:** Dark-first with light mode support (system preference detection)

**Dark Theme:**

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `hsl(224, 10%, 10%)` | Page background |
| `--foreground` | `hsl(0, 0%, 95%)` | Primary text |
| `--muted` | `hsl(224, 10%, 18%)` | Sidebar, cards |
| `--muted-foreground` | `hsl(0, 0%, 65%)` | Secondary text |
| `--primary` | `hsl(142, 70%, 45%)` | Accent (send button, links) |
| `--user-message` | `hsl(224, 15%, 22%)` | User message background |
| `--ai-message` | `transparent` | AI message (no background) |
| `--border` | `hsl(224, 10%, 20%)` | Dividers, borders |
| `--destructive` | `hsl(0, 70%, 50%)` | Errors, delete actions |

**Light Theme:**

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `hsl(0, 0%, 100%)` | Page background |
| `--foreground` | `hsl(224, 10%, 10%)` | Primary text |
| `--muted` | `hsl(224, 10%, 96%)` | Sidebar, cards |
| `--primary` | `hsl(142, 70%, 35%)` | Accent (darker for contrast) |

### Typography System

**Font Stack:**
```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;
```

**Type Scale (rem):**

| Token | Size | Line Height | Usage |
|-------|------|-------------|-------|
| `text-xs` | 0.75rem | 1rem | Timestamps, metadata |
| `text-sm` | 0.875rem | 1.25rem | Secondary text, labels |
| `text-base` | 1rem | 1.5rem | Body text, messages |
| `text-lg` | 1.125rem | 1.75rem | Subheadings |
| `text-xl` | 1.25rem | 1.75rem | Section headers |
| `text-2xl` | 1.5rem | 2rem | Page titles |

**Code Typography:**
- Font: JetBrains Mono
- Size: 0.875rem (14px)
- Line height: 1.5

### Spacing & Layout Foundation

**Spacing Scale (4px base):**

| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | 4px | Tight gaps |
| `space-2` | 8px | Icon padding, inline gaps |
| `space-3` | 12px | Button padding, small gaps |
| `space-4` | 16px | Card padding, section gaps |
| `space-6` | 24px | Large section gaps |
| `space-8` | 32px | Page margins |

**Layout Structure:**
- Sidebar: 260px (collapsible on mobile)
- Chat max-width: 768px (centered)
- Message padding: 16px
- Input area: sticky bottom

**Responsive Breakpoints:**

| Breakpoint | Width | Behavior |
|------------|-------|----------|
| Mobile | < 768px | Sidebar as drawer |
| Tablet | 768-1024px | Collapsible sidebar |
| Desktop | > 1024px | Persistent sidebar |

### Accessibility Considerations

**Contrast Ratios (WCAG 2.1 AA):**
- Body text: ≥ 4.5:1
- Large text (18px+): ≥ 3:1
- UI components: ≥ 3:1

**Focus States:**
- Visible focus ring (2px solid primary)
- Skip-to-content link
- Keyboard navigation for all interactions

**Motion:**
- Respect `prefers-reduced-motion`
- Default animations: 150-200ms ease-out
- No auto-playing animations

## Design Direction Decision

### Design Directions Explored

Given the established AI chat pattern and our "ChatGPT-like experience" goal, the design direction follows proven conventions:

| Direction | Description | Fit |
|-----------|-------------|-----|
| **ChatGPT Classic** | Sidebar left, centered chat, minimal UI | ✅ Primary |
| **Claude Style** | Similar layout, refined typography | ✅ Influence |
| **Dense/Power User** | Compact, more visible controls | ❌ Not for MVP |

### Chosen Direction

**ChatGPT Classic with Claude refinements**

**Layout:**
```
┌─────────────────────────────────────────────────────┐
│ ┌──────────┐ ┌────────────────────────────────────┐ │
│ │ Sidebar  │ │         Chat Area                  │ │
│ │          │ │  ┌──────────────────────────────┐  │ │
│ │ [+ New]  │ │  │ User message                 │  │ │
│ │          │ │  └──────────────────────────────┘  │ │
│ │ Today    │ │  ┌──────────────────────────────┐  │ │
│ │ • Conv 1 │ │  │ AI response (streaming)      │  │ │
│ │ • Conv 2 │ │  │ with markdown + code blocks  │  │ │
│ │          │ │  └──────────────────────────────┘  │ │
│ │ Yesterday│ │                                    │ │
│ │ • Conv 3 │ │  ┌──────────────────────────────┐  │ │
│ │          │ │  │ [Input area        ] [Send]  │  │ │
│ └──────────┘ │  └──────────────────────────────┘  │ │
│              └────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

**Key Visual Decisions:**
- Sidebar: 260px, muted background, collapsible
- Chat: Max 768px, centered, generous padding
- Messages: User has subtle background, AI has none
- Input: Auto-expanding, sticky bottom, prominent send

### Design Rationale

1. **Familiarity** — Users expect this layout from ChatGPT/Claude
2. **Focus** — Centered chat maximizes reading comfort
3. **Efficiency** — Sidebar provides quick conversation access
4. **Scalability** — Pattern works on all screen sizes

### Implementation Approach

**Component Hierarchy:**
```
<Layout>
  <Sidebar>
    <NewConversationButton />
    <ConversationList />
    <UserMenu />
  </Sidebar>
  <ChatArea>
    <MessageList>
      <ChatMessage /> (repeated)
    </MessageList>
    <ChatInput />
  </ChatArea>
</Layout>
```

**Responsive Behavior:**
- Desktop (>1024px): Persistent sidebar
- Tablet (768-1024px): Collapsible sidebar
- Mobile (<768px): Drawer sidebar, hamburger trigger

## User Journey Flows

### Journey 1: Anonymous First-Time Chat

**Goal:** User explores AI chat without friction

```mermaid
flowchart TD
    A[Land on homepage] --> B{Has existing session?}
    B -->|No| C[Show empty chat with welcome]
    B -->|Yes| D[Show last conversation]
    C --> E[User types message]
    E --> F[Send message]
    F --> G[Show typing indicator]
    G --> H[Stream AI response]
    H --> I{User satisfied?}
    I -->|Yes| J[Continue conversation]
    I -->|No| K[Regenerate response]
    K --> G
    J --> L{Hit rate limit?}
    L -->|No| E
    L -->|Yes| M[Show signup prompt]
    M --> N{User signs up?}
    N -->|Yes| O[Preserve conversation, continue]
    N -->|No| P[Show limit message, wait]
```

**Key Interactions:**
- No login required to start
- Rate limit: 5 messages/hour anonymous
- Gentle signup prompt, not blocking

### Journey 2: Power User Multi-Turn Conversation

**Goal:** Extended conversation with full context

```mermaid
flowchart TD
    A[Open app] --> B[Show conversation list]
    B --> C{New or existing?}
    C -->|New| D[Click + New Chat]
    C -->|Existing| E[Select conversation]
    D --> F[Empty chat, focus input]
    E --> G[Load conversation history]
    G --> H[Scroll to bottom]
    F --> I[User types message]
    H --> I
    I --> J[Send with full context]
    J --> K[Stream response]
    K --> L{Need code?}
    L -->|Yes| M[Render code block]
    M --> N[Show copy button]
    L -->|No| O[Render markdown]
    N --> P[User continues]
    O --> P
    P --> Q{Long conversation?}
    Q -->|Yes| R[Context window management]
    R --> I
    Q -->|No| I
```

**Key Interactions:**
- Full conversation history loaded
- Code blocks with syntax highlighting
- Context window managed transparently

### Journey 3: Error Recovery Flow

**Goal:** Graceful handling of failures

```mermaid
flowchart TD
    A[User sends message] --> B{Network OK?}
    B -->|No| C[Show offline indicator]
    C --> D[Queue message locally]
    D --> E{Network restored?}
    E -->|Yes| F[Auto-retry send]
    E -->|No| G[Show retry button]
    B -->|Yes| H[Send to server]
    H --> I{Server OK?}
    I -->|No| J[Show error toast]
    J --> K[Offer retry]
    I -->|Yes| L[Stream response]
    L --> M{Stream interrupted?}
    M -->|Yes| N[Show partial + retry]
    M -->|No| O[Complete response]
    K --> H
    N --> P[User clicks retry]
    P --> H
```

**Key Interactions:**
- Never lose user's message
- Clear error states with actions
- Auto-retry when possible

### Journey 4: Conversation Management

**Goal:** Organize and find conversations

```mermaid
flowchart TD
    A[View sidebar] --> B[See conversation list]
    B --> C{Action?}
    C -->|Search| D[Type in search]
    D --> E[Filter conversations]
    E --> F[Select result]
    C -->|Rename| G[Click conversation menu]
    G --> H[Select rename]
    H --> I[Edit title inline]
    I --> J[Press Enter to save]
    C -->|Delete| K[Click conversation menu]
    K --> L[Select delete]
    L --> M[Show confirmation]
    M --> N{Confirm?}
    N -->|Yes| O[Delete + show toast with undo]
    N -->|No| P[Cancel]
    F --> Q[Load conversation]
```

**Key Interactions:**
- Inline rename (no modal)
- Delete with undo (not confirm dialog)
- Instant search filtering

### Journey Patterns

**Navigation Patterns:**
- Sidebar for conversation switching
- Keyboard shortcuts (Cmd+N for new, Cmd+K for search)
- Mobile: drawer with swipe gesture

**Feedback Patterns:**
- Optimistic UI for sends
- Toast for background actions
- Inline errors near the problem

**Recovery Patterns:**
- Auto-save everything
- Undo instead of confirm
- Retry with preserved input

### Flow Optimization Principles

1. **Zero-friction start** — Anonymous users chat immediately
2. **Preserve user work** — Never lose typed messages
3. **Progressive disclosure** — Show features as needed
4. **Undo over confirm** — Faster, less disruptive
5. **Smart defaults** — System theme, reasonable limits

## Component Strategy

### Design System Components (shadcn/ui)

**Available and will use:**

| Component | Usage |
|-----------|-------|
| `Button` | Send, actions, navigation |
| `Input` | Search, settings forms |
| `Textarea` | Chat input (extended) |
| `Dialog` | Settings, confirmations |
| `DropdownMenu` | Conversation actions, user menu |
| `Toast` | Notifications, errors |
| `ScrollArea` | Message list, sidebar |
| `Skeleton` | Loading states |
| `Avatar` | User/AI icons |
| `Tooltip` | Action hints |

### Custom Components

**ChatMessage**
- **Purpose:** Display a single message (user or AI)
- **Content:** Role indicator, message content (markdown), timestamp, actions
- **States:** Default, streaming, error, regenerating
- **Variants:** User message, AI message
- **Accessibility:** Role="article", aria-label for role

```tsx
interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
  onRegenerate?: () => void;
  onCopy?: () => void;
}
```

**StreamingText**
- **Purpose:** Render tokens as they arrive
- **Content:** Partial text with cursor
- **States:** Streaming, complete
- **Accessibility:** aria-live="polite" for screen readers

```tsx
interface StreamingTextProps {
  content: string;
  isComplete: boolean;
}
```

**CodeBlock**
- **Purpose:** Display syntax-highlighted code
- **Content:** Code, language, copy button
- **States:** Default, copied (with feedback)
- **Accessibility:** Focusable, keyboard copy

```tsx
interface CodeBlockProps {
  code: string;
  language: string;
  onCopy?: () => void;
}
```

**ConversationItem**
- **Purpose:** Sidebar conversation entry
- **Content:** Title, timestamp, actions menu
- **States:** Default, active, hover, editing (rename)
- **Accessibility:** Role="listitem", keyboard navigation

```tsx
interface ConversationItemProps {
  id: string;
  title: string;
  updatedAt: Date;
  isActive: boolean;
  onSelect: () => void;
  onRename: (title: string) => void;
  onDelete: () => void;
}
```

**ChatInput**
- **Purpose:** Message composition area
- **Content:** Textarea, send button, character count
- **States:** Empty, typing, submitting, disabled
- **Accessibility:** Label, keyboard submit (Enter)

```tsx
interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  maxLength?: number;
}
```

### Component Implementation Strategy

**Build Order:**
1. **Foundation:** Extend shadcn/ui components with chat-specific tokens
2. **Core:** ChatMessage, StreamingText, ChatInput
3. **Navigation:** ConversationItem, Sidebar
4. **Enhancement:** CodeBlock, MarkdownRenderer

**Patterns:**
- All custom components use Tailwind + design tokens
- Composition over configuration (small, focused components)
- Controlled components with clear prop interfaces
- Co-located tests with each component

### Implementation Roadmap

**Phase 1 — MVP Core:**
- ChatMessage (user + AI variants)
- StreamingText
- ChatInput
- ConversationItem

**Phase 2 — Rich Content:**
- CodeBlock with Shiki
- MarkdownRenderer with remark-gfm
- CopyButton with feedback

**Phase 3 — Polish:**
- Skeleton loaders for all states
- Error boundaries per component
- Keyboard shortcuts

## UX Consistency Patterns

### Button Hierarchy

| Level | Style | Usage | Example |
|-------|-------|-------|---------|
| **Primary** | Solid, primary color | Main action per screen | Send message, Sign up |
| **Secondary** | Outline, muted | Supporting actions | Cancel, Settings |
| **Ghost** | No border, text only | Tertiary actions | Copy, Regenerate |
| **Destructive** | Solid, destructive color | Dangerous actions | Delete conversation |

**Button States:**
- Default → Hover (slight brightness) → Active (pressed) → Disabled (50% opacity)
- Loading: Replace text with spinner, maintain width

### Feedback Patterns

**Success:**
- Toast notification (bottom-right, auto-dismiss 3s)
- Green accent, checkmark icon
- Example: "Message copied to clipboard"

**Error:**
- Inline error near the problem (preferred)
- Toast for background errors
- Red accent, alert icon
- Always include recovery action
- Example: "Failed to send. [Retry]"

**Loading:**
- Skeleton for content areas
- Spinner for buttons/actions
- Typing indicator for AI response
- Never block entire UI

**Empty States:**
- Friendly illustration or icon
- Clear explanation
- Primary action to resolve
- Example: "No conversations yet. Start chatting!"

### Form Patterns

**Input Validation:**
- Validate on blur (not on every keystroke)
- Show error below input, red border
- Clear error when user starts typing
- Success state optional (green border)

**Chat Input Specific:**
- Auto-expand up to 200px, then scroll
- Enter to send, Shift+Enter for newline
- Character count when approaching limit
- Disable send when empty or submitting

### Navigation Patterns

**Sidebar:**
- Persistent on desktop (>1024px)
- Collapsible on tablet (768-1024px)
- Drawer on mobile (<768px)
- Active item highlighted
- Hover shows actions menu

**Conversation Switching:**
- Instant switch (optimistic)
- Preserve scroll position per conversation
- Auto-save current input when switching

**Keyboard Shortcuts:**

| Shortcut | Action |
|----------|--------|
| `Cmd/Ctrl + N` | New conversation |
| `Cmd/Ctrl + K` | Search conversations |
| `Escape` | Close sidebar (mobile) |
| `Enter` | Send message |

### Modal & Overlay Patterns

**When to use modals:**
- Settings (complex forms)
- Destructive confirmations (delete account)
- Authentication flows

**When NOT to use modals:**
- Simple confirmations (use undo instead)
- Single-field edits (use inline)
- Notifications (use toast)

**Modal Behavior:**
- Close on Escape key
- Close on backdrop click
- Trap focus inside modal
- Return focus on close

### Loading & Skeleton Patterns

**Message List:**
- Skeleton messages while loading history
- 3-5 skeleton items, varying widths

**Conversation List:**
- Skeleton items in sidebar
- Maintain layout structure

**Streaming Response:**
- Show typing indicator immediately
- Render tokens as they arrive
- Blinking cursor at end
- Stop button visible during stream

### Error Recovery Patterns

**Network Errors:**
1. Show inline error with retry button
2. Preserve user's message
3. Auto-retry once after 2s
4. Manual retry available

**Rate Limit:**
1. Show friendly message with wait time
2. Countdown timer if applicable
3. Suggest signup for higher limits

**Server Errors:**
1. Generic friendly message
2. "Try again" action
3. Log error for debugging

## Responsive Design & Accessibility

### Responsive Strategy

**Mobile-First Approach:** Design for mobile, enhance for larger screens.

**Device Strategies:**

| Device | Layout | Key Adaptations |
|--------|--------|-----------------|
| **Mobile** (<768px) | Single column | Drawer sidebar, full-width chat, bottom-anchored input |
| **Tablet** (768-1024px) | Collapsible sidebar | Toggle sidebar, touch-optimized targets |
| **Desktop** (>1024px) | Persistent sidebar | Side-by-side layout, keyboard shortcuts |

**Layout Transformations:**
- Sidebar: Persistent → Collapsible → Drawer
- Chat area: Constrained width → Full width
- Input: Always bottom-anchored, full width on mobile

### Breakpoint Strategy

**Tailwind Breakpoints:**
```css
sm: 640px   /* Large phones */
md: 768px   /* Tablets */
lg: 1024px  /* Small laptops */
xl: 1280px  /* Desktops */
```

**Key Breakpoint Behaviors:**

| Breakpoint | Sidebar | Chat Width | Touch Targets |
|------------|---------|------------|---------------|
| < 768px | Hidden (drawer) | 100% | 44px minimum |
| 768-1024px | Collapsible | 100% - sidebar | 44px minimum |
| > 1024px | Persistent 260px | max 768px centered | Standard |

### Accessibility Strategy

**Compliance Level:** WCAG 2.1 AA (as specified in PRD NFRs)

**Core Requirements:**

| Category | Requirement | Implementation |
|----------|-------------|----------------|
| **Perceivable** | 4.5:1 contrast ratio | Design tokens enforce compliance |
| **Operable** | Keyboard navigation | All interactions keyboard-accessible |
| **Understandable** | Clear labels | ARIA labels on all interactive elements |
| **Robust** | Screen reader support | Semantic HTML, live regions for streaming |

**Chat-Specific Accessibility:**
- `aria-live="polite"` for streaming responses
- Skip link to main chat area
- Focus management after send
- Announce new messages to screen readers

**Keyboard Navigation:**

| Key | Action |
|-----|--------|
| `Tab` | Move between interactive elements |
| `Enter` | Activate buttons, send message |
| `Escape` | Close modals, cancel actions |
| `Arrow keys` | Navigate conversation list |

### Testing Strategy

**Automated Testing:**
- axe-core for accessibility audits
- Lighthouse CI in pipeline
- Jest + Testing Library for component a11y

**Manual Testing:**
- VoiceOver (macOS/iOS)
- Keyboard-only navigation
- High contrast mode
- Reduced motion preference

**Device Testing:**
- Chrome DevTools device emulation
- Real device testing (iOS Safari, Android Chrome)
- BrowserStack for cross-browser

### Implementation Guidelines

**Responsive Development:**
```tsx
// Mobile-first Tailwind classes
<div className="w-full md:w-[768px] lg:max-w-[768px]">
  {/* Content */}
</div>

// Sidebar visibility
<aside className="hidden md:block md:w-[260px]">
  {/* Sidebar */}
</aside>
```

**Accessibility Development:**
```tsx
// Streaming message with live region
<div 
  role="log" 
  aria-live="polite" 
  aria-label="Chat messages"
>
  {messages.map(msg => <ChatMessage key={msg.id} {...msg} />)}
</div>

// Skip link
<a href="#main-chat" className="sr-only focus:not-sr-only">
  Skip to chat
</a>
```

**Focus Management:**
- Return focus to input after message sent
- Trap focus in modals
- Visible focus indicators (2px ring)
