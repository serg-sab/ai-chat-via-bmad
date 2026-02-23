---
stepsCompleted: [1, 2, 3, 4]
status: 'complete'
completedAt: '2026-02-23'
inputDocuments: ['prd.md', 'architecture.md', 'ux-design-specification.md']
workflowType: 'epics-and-stories'
project_name: 'ai-chat-via-bmad'
user_name: 'Serg'
date: '2026-02-23'
---

# ai-chat-via-bmad - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for ai-chat-via-bmad, decomposing the requirements from the PRD, UX Design, and Architecture into implementable stories.

## Requirements Inventory

### Functional Requirements

**Chat Experience (FR1-9):**
- FR1: Users can create a new conversation
- FR2: Users can send messages and receive assistant responses
- FR3: Users can view assistant responses as they stream token-by-token
- FR4: Users can stop generation mid-stream
- FR5: Users can regenerate the last assistant response
- FR6: Users can edit a previous user message and re-run from that point (Phase 2)
- FR7: Users can view markdown-formatted responses including headings, lists, tables, and links
- FR8: Users can view syntax-highlighted code blocks with copy functionality
- FR9: Users can upload files for context (Phase 2)

**Conversation History (FR10-15):**
- FR10: Logged-in users can access their persisted conversation history
- FR11: Users can view a sidebar list of conversations with title and last updated time
- FR12: Users can rename conversations
- FR13: Users can delete conversations
- FR14: Users can search conversation titles and message content
- FR15: Users can generate shareable view-only links to conversations (Phase 2)

**Authentication & User Settings (FR16-22):**
- FR16: Users can authenticate via Google OAuth
- FR17: Users can authenticate via magic link email
- FR18: Users can sign out
- FR19: Users can set theme preference (light/dark/system)
- FR20: Users can select default model (if multiple available)
- FR21: Users can opt in/out of "improve the model" data sharing
- FR22: Users can request account deletion

**Anonymous Access (FR23-25):**
- FR23: Anonymous visitors can use chat without creating an account
- FR24: Anonymous visitors are subject to stricter rate limits than logged-in users
- FR25: Anonymous visitors can see signup prompts after using the service

**Model Orchestration (FR26-30):**
- FR26: System routes requests to configured LLM provider with retry/backoff
- FR27: System maintains conversation context across multiple turns
- FR28: System applies context window strategy (truncation) for long conversations
- FR29: System applies system prompt and app policy to every conversation
- FR30: System enforces per-user and per-IP rate limits

**Safety & Moderation (FR31-35):**
- FR31: System filters input/output for disallowed content
- FR32: System provides safe completion alternatives when content is blocked
- FR33: Users can report problematic assistant responses
- FR34: System captures conversation context with user reports
- FR35: System delineates trusted/untrusted content for prompt injection defense

**Admin & Observability (FR36-42):**
- FR36: Admins can view request volume, latency, and error rate metrics
- FR37: Admins can view token usage and cost estimates by day
- FR38: Admins can view top users by usage (privacy-aware)
- FR39: Admins can correlate UI requests with backend and model provider calls
- FR40: Admins can toggle feature flags for streaming, attachments, and other features
- FR41: Admins can activate kill switch for a model/provider
- FR42: Admins can review user reports with full conversation context

### NonFunctional Requirements

| Category | Requirement |
|----------|-------------|
| **Performance** | P95 TTFT < 2s, P95 E2E < 8s, backend latency < 300ms |
| **Reliability** | 99.5% uptime (MVP), graceful degradation required |
| **Security** | OWASP Top 10, TLS, CSP, CSRF, XSS protection |
| **Scalability** | 500 concurrent users (MVP), 10x growth headroom |
| **Accessibility** | WCAG 2.1 AA compliance |
| **Privacy** | GDPR-style rights, configurable data retention |

### Additional Requirements

**From Architecture - Starter Template:**
- Initialize with: `npx create-next-app@latest ai-chat --typescript --tailwind --eslint --app --src-dir`

**From Architecture - Technology Stack:**
- Next.js 14+ with App Router
- Drizzle ORM + PostgreSQL
- NextAuth.js (Google OAuth + Magic Link)
- Vercel AI SDK for streaming
- Zustand + TanStack Query
- Tailwind CSS + shadcn/ui

**From Architecture - Infrastructure:**
- Vercel deployment
- PostgreSQL (Vercel Postgres/Neon/Supabase)
- Upstash for rate limiting
- SSE streaming via ReadableStream

**From UX Design - Component Requirements:**
- ChatMessage, StreamingText, CodeBlock, ConversationItem, ChatInput components
- Mobile-first responsive design (breakpoints: 768px, 1024px)
- Keyboard shortcuts (Cmd+N, Cmd+K, Enter, Escape)

**From UX Design - Accessibility:**
- aria-live="polite" for streaming
- Skip links, focus management
- 4.5:1 contrast ratio

**From UX Design - UX Patterns:**
- Optimistic UI for sends
- Toast notifications for background actions
- Undo instead of confirm for deletions
- Skeleton loaders for loading states

### FR Coverage Map

| FR | Epic | Description |
|----|------|-------------|
| FR1 | Epic 1 | Create new conversation |
| FR2 | Epic 1 | Send/receive messages |
| FR3 | Epic 1 | Streaming responses |
| FR4 | Epic 1 | Stop generation |
| FR5 | Epic 1 | Regenerate response |
| FR6 | Epic 7 | Edit & branch (Phase 2) |
| FR7 | Epic 1 | Markdown rendering |
| FR8 | Epic 1 | Code blocks with copy |
| FR9 | Epic 7 | File upload (Phase 2) |
| FR10 | Epic 3 | Persisted history |
| FR11 | Epic 3 | Sidebar conversation list |
| FR12 | Epic 3 | Rename conversations |
| FR13 | Epic 3 | Delete conversations |
| FR14 | Epic 3 | Search conversations |
| FR15 | Epic 7 | Share links (Phase 2) |
| FR16 | Epic 2 | Google OAuth |
| FR17 | Epic 2 | Magic link auth |
| FR18 | Epic 2 | Sign out |
| FR19 | Epic 2 | Theme preference |
| FR20 | Epic 2 | Model selection |
| FR21 | Epic 2 | Data sharing opt-in |
| FR22 | Epic 2 | Account deletion |
| FR23 | Epic 4 | Anonymous chat access |
| FR24 | Epic 4 | Anonymous rate limits |
| FR25 | Epic 4 | Signup prompts |
| FR26 | Epic 1 | LLM routing with retry |
| FR27 | Epic 1 | Multi-turn context |
| FR28 | Epic 1 | Context truncation |
| FR29 | Epic 1 | System prompt |
| FR30 | Epic 4 | Rate limiting |
| FR31 | Epic 5 | Content filtering |
| FR32 | Epic 5 | Safe alternatives |
| FR33 | Epic 5 | User reporting |
| FR34 | Epic 5 | Report context capture |
| FR35 | Epic 5 | Prompt injection defense |
| FR36 | Epic 6 | Volume/latency/error metrics |
| FR37 | Epic 6 | Token usage/cost |
| FR38 | Epic 6 | Top users view |
| FR39 | Epic 6 | Request correlation |
| FR40 | Epic 6 | Feature flags |
| FR41 | Epic 6 | Kill switch |
| FR42 | Epic 6 | Report review |

## Epic List

### Epic 1: Project Foundation & Core Chat
Users can send messages and receive streaming AI responses in a functional chat interface with markdown and code block rendering.
**FRs covered:** FR1, FR2, FR3, FR4, FR5, FR7, FR8, FR26, FR27, FR28, FR29

### Epic 2: Authentication & User Management
Users can sign up, log in, and manage their account settings including theme and model preferences.
**FRs covered:** FR16, FR17, FR18, FR19, FR20, FR21, FR22

### Epic 3: Conversation Persistence & History
Logged-in users can access, organize, and search their conversation history via a sidebar interface.
**FRs covered:** FR10, FR11, FR12, FR13, FR14

### Epic 4: Anonymous Access & Rate Limiting
Anonymous visitors can use the chat with appropriate limits, and all users are protected from abuse.
**FRs covered:** FR23, FR24, FR25, FR30

### Epic 5: Safety & Content Moderation
System protects users from harmful content and enables reporting of issues.
**FRs covered:** FR31, FR32, FR33, FR34, FR35

### Epic 6: Admin Dashboard & Observability
Admins can monitor system health, costs, and respond to incidents.
**FRs covered:** FR36, FR37, FR38, FR39, FR40, FR41, FR42

### Epic 7: Advanced Features (Phase 2)
Power users get enhanced capabilities including edit/branch, file upload, and sharing.
**FRs covered:** FR6, FR9, FR15

---

## Epic 1: Project Foundation & Core Chat

Users can send messages and receive streaming AI responses in a functional chat interface with markdown and code block rendering.

### Story 1.1: Project Initialization & Database Schema

As a **developer**,
I want **the project scaffolded with Next.js and core database schema**,
So that **I have a working foundation to build features on**.

**Acceptance Criteria:**

**Given** a fresh development environment
**When** I run `npx create-next-app@latest ai-chat --typescript --tailwind --eslint --app --src-dir`
**Then** the project initializes with TypeScript, Tailwind, ESLint, and App Router
**And** Drizzle ORM is configured with PostgreSQL connection
**And** the `users`, `conversations`, and `messages` tables are created
**And** environment variables are validated with Zod
**And** the dev server starts without errors

### Story 1.2: Basic Chat UI Layout

As a **user**,
I want **a clean chat interface with message input**,
So that **I can see where to type and view messages**.

**Acceptance Criteria:**

**Given** I open the application
**When** the page loads
**Then** I see a centered chat area with max-width 768px
**And** I see an input area at the bottom with a send button
**And** the input auto-expands as I type (up to 200px)
**And** the layout is responsive (full-width on mobile)
**And** the UI follows the dark-first theme from UX spec

### Story 1.3: LLM Provider Integration

As a **user**,
I want **to send a message and receive an AI response**,
So that **I can have a conversation with the AI**.

**Acceptance Criteria:**

**Given** I am on the chat page
**When** I type a message and click Send (or press Enter)
**Then** my message appears in the chat
**And** a request is sent to `/api/chat`
**And** the LLM provider is called via Vercel AI SDK
**And** the response is returned and displayed
**And** errors are handled gracefully with user-friendly messages

### Story 1.4: Streaming Response Display

As a **user**,
I want **to see the AI response stream token-by-token**,
So that **I get immediate feedback and don't wait for the full response**.

**Acceptance Criteria:**

**Given** I have sent a message
**When** the AI starts responding
**Then** I see a typing indicator immediately
**And** tokens appear as they stream via SSE
**And** the message area auto-scrolls to show new content
**And** time-to-first-token is under 2 seconds (P95)
**And** `aria-live="polite"` announces completion to screen readers

### Story 1.5: Stop Generation

As a **user**,
I want **to stop the AI mid-response**,
So that **I can interrupt if the response isn't what I need**.

**Acceptance Criteria:**

**Given** the AI is streaming a response
**When** I click the Stop button
**Then** the stream stops within 1 second
**And** the partial response is preserved and displayed
**And** the Stop button changes back to Send
**And** I can send a new message immediately

### Story 1.6: Regenerate Response

As a **user**,
I want **to regenerate the last AI response**,
So that **I can get a different answer if the first wasn't helpful**.

**Acceptance Criteria:**

**Given** there is at least one AI response in the conversation
**When** I click the Regenerate button on the last AI message
**Then** the previous response is replaced with a new streaming response
**And** the regeneration uses the same conversation context
**And** I can stop the regeneration if needed

### Story 1.7: Markdown Rendering

As a **user**,
I want **AI responses to render markdown formatting**,
So that **I can read well-structured content with headings, lists, and links**.

**Acceptance Criteria:**

**Given** the AI responds with markdown content
**When** the response is displayed
**Then** headings (h1-h6) render with appropriate styling
**And** lists (ordered and unordered) render correctly
**And** tables render with proper alignment
**And** links are clickable and open in new tabs
**And** content is sanitized to prevent XSS attacks

### Story 1.8: Code Block Rendering with Copy

As a **user**,
I want **code blocks to have syntax highlighting and a copy button**,
So that **I can easily read and use code snippets**.

**Acceptance Criteria:**

**Given** the AI responds with a code block
**When** the response is displayed
**Then** the code block has syntax highlighting (via Shiki)
**And** the language is detected and displayed
**And** a Copy button appears on hover
**And** clicking Copy copies the code to clipboard
**And** a "Copied!" confirmation appears briefly

### Story 1.9: Multi-Turn Context Management

As a **user**,
I want **the AI to remember our conversation**,
So that **I can have coherent multi-turn discussions**.

**Acceptance Criteria:**

**Given** I have sent multiple messages in a conversation
**When** I send a new message
**Then** the full conversation history is sent to the LLM
**And** the AI response reflects understanding of previous context
**And** context is truncated if it exceeds the token limit
**And** the system prompt is applied to every request

---

## Epic 2: Authentication & User Management

Users can sign up, log in, and manage their account settings including theme and model preferences.

### Story 2.1: Google OAuth Authentication

As a **user**,
I want **to sign in with my Google account**,
So that **I can quickly access the app without creating a new password**.

**Acceptance Criteria:**

**Given** I am on the login page
**When** I click "Sign in with Google"
**Then** I am redirected to Google's OAuth consent screen
**And** after authorizing, I am redirected back to the app
**And** my user record is created (if new) or retrieved (if existing)
**And** I am logged in with a JWT session
**And** I see my profile info in the user menu

### Story 2.2: Magic Link Authentication

As a **user**,
I want **to sign in via email magic link**,
So that **I can access the app without remembering a password**.

**Acceptance Criteria:**

**Given** I am on the login page
**When** I enter my email and click "Send Magic Link"
**Then** I see a confirmation message
**And** I receive an email with a secure login link
**And** clicking the link logs me in automatically
**And** the link expires after 15 minutes
**And** the link can only be used once

### Story 2.3: Sign Out

As a **user**,
I want **to sign out of my account**,
So that **I can secure my session on shared devices**.

**Acceptance Criteria:**

**Given** I am logged in
**When** I click "Sign Out" in the user menu
**Then** my session is invalidated
**And** I am redirected to the home page
**And** I can no longer access protected routes
**And** a new anonymous session begins

### Story 2.4: Theme Preference

As a **user**,
I want **to choose between light, dark, or system theme**,
So that **the app matches my visual preference**.

**Acceptance Criteria:**

**Given** I am logged in and on the settings page
**When** I select a theme option (Light/Dark/System)
**Then** the theme changes immediately
**And** my preference is saved to the database
**And** the preference persists across sessions
**And** "System" respects `prefers-color-scheme`

### Story 2.5: Model Selection

As a **user**,
I want **to select my default AI model**,
So that **I can choose the model that best fits my needs**.

**Acceptance Criteria:**

**Given** I am logged in and on the settings page
**When** I select a model from the available options
**Then** my selection is saved to the database
**And** new conversations use my selected model
**And** the model name is displayed in the chat UI

### Story 2.6: Data Sharing Opt-In/Out

As a **user**,
I want **to control whether my data is used to improve the model**,
So that **I have transparency and control over my privacy**.

**Acceptance Criteria:**

**Given** I am logged in and on the settings page
**When** I toggle the "Improve the model" setting
**Then** my preference is saved to the database
**And** the setting is clearly explained
**And** the default is opt-out (privacy-first)

### Story 2.7: Account Deletion Request

As a **user**,
I want **to request deletion of my account**,
So that **I can exercise my right to be forgotten**.

**Acceptance Criteria:**

**Given** I am logged in and on the settings page
**When** I click "Delete Account" and confirm
**Then** I see a confirmation that deletion is scheduled
**And** my account is marked for deletion
**And** I am logged out
**And** my data is deleted within the configured retention period

---

## Epic 3: Conversation Persistence & History

Logged-in users can access, organize, and search their conversation history via a sidebar interface.

### Story 3.1: Conversation Persistence

As a **logged-in user**,
I want **my conversations to be saved automatically**,
So that **I can continue them later**.

**Acceptance Criteria:**

**Given** I am logged in and chatting
**When** I send a message
**Then** the conversation is saved to the database
**And** messages are associated with my user ID
**And** the conversation persists after page refresh
**And** the conversation appears in my history

### Story 3.2: Sidebar Conversation List

As a **logged-in user**,
I want **to see my conversations in a sidebar**,
So that **I can quickly switch between them**.

**Acceptance Criteria:**

**Given** I am logged in
**When** I view the chat interface
**Then** I see a sidebar with my conversation list
**And** conversations show title and last updated time
**And** conversations are grouped by date (Today, Yesterday, etc.)
**And** the active conversation is highlighted
**And** clicking a conversation loads it in the chat area

### Story 3.3: New Conversation

As a **user**,
I want **to start a new conversation**,
So that **I can discuss a different topic**.

**Acceptance Criteria:**

**Given** I am on the chat page
**When** I click the "+ New Chat" button (or Cmd+N)
**Then** a new empty conversation is created
**And** the chat area clears
**And** the input is focused
**And** the new conversation appears in the sidebar

### Story 3.4: Rename Conversation

As a **user**,
I want **to rename my conversations**,
So that **I can organize them meaningfully**.

**Acceptance Criteria:**

**Given** I have a conversation in my history
**When** I click the menu on a conversation and select "Rename"
**Then** the title becomes editable inline
**And** I can type a new title
**And** pressing Enter saves the new title
**And** pressing Escape cancels the edit
**And** the change is saved to the database

### Story 3.5: Delete Conversation

As a **user**,
I want **to delete conversations I no longer need**,
So that **I can keep my history clean**.

**Acceptance Criteria:**

**Given** I have a conversation in my history
**When** I click the menu on a conversation and select "Delete"
**Then** the conversation is removed from the list
**And** a toast appears with an "Undo" option
**And** clicking Undo restores the conversation
**And** after 5 seconds, the deletion is permanent
**And** the conversation is removed from the database

### Story 3.6: Search Conversations

As a **user**,
I want **to search my conversation history**,
So that **I can find past discussions quickly**.

**Acceptance Criteria:**

**Given** I have multiple conversations
**When** I type in the search box (or press Cmd+K)
**Then** conversations are filtered by title and message content
**And** results appear within 1 second
**And** matching text is highlighted
**And** clicking a result opens that conversation
**And** clearing search shows all conversations

---

## Epic 4: Anonymous Access & Rate Limiting

Anonymous visitors can use the chat with appropriate limits, and all users are protected from abuse.

### Story 4.1: Anonymous Chat Access

As an **anonymous visitor**,
I want **to use the chat without signing up**,
So that **I can try the product before committing**.

**Acceptance Criteria:**

**Given** I am not logged in
**When** I visit the homepage
**Then** I see the chat interface immediately
**And** I can send messages and receive responses
**And** my session is tracked via anonymous session ID
**And** no account creation is required

### Story 4.2: Anonymous Rate Limits

As the **system**,
I want **to apply stricter rate limits to anonymous users**,
So that **abuse is prevented while allowing legitimate trial usage**.

**Acceptance Criteria:**

**Given** I am an anonymous user
**When** I send messages
**Then** I am limited to 5 messages per hour
**And** I see a friendly message when I hit the limit
**And** the message shows when I can send again
**And** rate limits are tracked per IP address

### Story 4.3: Authenticated Rate Limits

As the **system**,
I want **to apply appropriate rate limits to logged-in users**,
So that **resources are protected while enabling normal usage**.

**Acceptance Criteria:**

**Given** I am a logged-in user
**When** I send messages
**Then** I am limited to 50 messages per hour
**And** I see a friendly message when I hit the limit
**And** rate limits are tracked per user ID
**And** limits reset on the hour

### Story 4.4: Signup Prompts

As an **anonymous visitor**,
I want **to see gentle prompts to sign up**,
So that **I understand the benefits of creating an account**.

**Acceptance Criteria:**

**Given** I am an anonymous user
**When** I have sent 3+ messages
**Then** I see a subtle prompt suggesting signup
**And** the prompt explains benefits (save history, higher limits)
**And** the prompt is dismissible
**And** the prompt doesn't block my usage
**And** clicking "Sign Up" takes me to the login page

---

## Epic 5: Safety & Content Moderation

System protects users from harmful content and enables reporting of issues.

### Story 5.1: Input Content Filtering

As the **system**,
I want **to filter user input for disallowed content**,
So that **harmful requests are blocked before reaching the LLM**.

**Acceptance Criteria:**

**Given** a user sends a message
**When** the message is processed
**Then** it is checked against content policy rules
**And** disallowed content is blocked
**And** the user sees a friendly explanation
**And** the check adds minimal latency (<100ms)

### Story 5.2: Output Content Filtering

As the **system**,
I want **to filter AI responses for harmful content**,
So that **users are protected from inappropriate outputs**.

**Acceptance Criteria:**

**Given** the LLM generates a response
**When** the response is streamed
**Then** it is checked for disallowed content
**And** harmful content is replaced with a safe alternative
**And** the user sees an explanation if content was blocked
**And** partial safe content is still delivered

### Story 5.3: Report Problematic Response

As a **user**,
I want **to report a problematic AI response**,
So that **issues can be reviewed and the system improved**.

**Acceptance Criteria:**

**Given** I see an AI response
**When** I click the "Report" button
**Then** I see a form to describe the issue
**And** I can select a reason (harmful, incorrect, inappropriate)
**And** submitting creates a report record
**And** I see confirmation that the report was submitted

### Story 5.4: Report Context Capture

As the **system**,
I want **to capture full conversation context with reports**,
So that **reviewers have complete information**.

**Acceptance Criteria:**

**Given** a user submits a report
**When** the report is created
**Then** the full conversation history is captured
**And** the specific message is flagged
**And** user metadata is included (anonymized if needed)
**And** the report is stored for admin review

### Story 5.5: Prompt Injection Defense

As the **system**,
I want **to delineate trusted and untrusted content**,
So that **prompt injection attacks are mitigated**.

**Acceptance Criteria:**

**Given** a user sends a message
**When** the prompt is constructed
**Then** system instructions are clearly separated
**And** user content is marked as untrusted
**And** the LLM is instructed to treat user content as data
**And** common injection patterns are detected and logged

---

## Epic 6: Admin Dashboard & Observability

Admins can monitor system health, costs, and respond to incidents.

### Story 6.1: Admin Authentication & Layout

As an **admin**,
I want **to access a protected admin dashboard**,
So that **I can monitor and manage the system**.

**Acceptance Criteria:**

**Given** I am logged in as an admin user
**When** I navigate to /admin
**Then** I see the admin dashboard
**And** non-admin users are redirected with 403
**And** the layout shows navigation for admin sections

### Story 6.2: Request Volume & Latency Metrics

As an **admin**,
I want **to view request volume, latency, and error rates**,
So that **I can monitor system health**.

**Acceptance Criteria:**

**Given** I am on the admin dashboard
**When** I view the metrics section
**Then** I see request count for the selected period
**And** I see P50, P95, P99 latency metrics
**And** I see error rate percentage
**And** I can filter by time range (1h, 24h, 7d)
**And** data refreshes automatically

### Story 6.3: Token Usage & Cost Tracking

As an **admin**,
I want **to view token usage and cost estimates**,
So that **I can monitor and control expenses**.

**Acceptance Criteria:**

**Given** I am on the admin dashboard
**When** I view the cost section
**Then** I see total tokens used (input + output)
**And** I see estimated cost based on provider pricing
**And** I can view daily breakdown
**And** I can see trends over time

### Story 6.4: Top Users by Usage

As an **admin**,
I want **to see top users by usage**,
So that **I can identify heavy users and potential abuse**.

**Acceptance Criteria:**

**Given** I am on the admin dashboard
**When** I view the users section
**Then** I see a list of top users by message count
**And** user identifiers are privacy-aware (hashed or partial)
**And** I can see usage patterns per user
**And** I can click to investigate a specific user

### Story 6.5: Request Correlation

As an **admin**,
I want **to correlate UI requests with backend and LLM calls**,
So that **I can debug issues end-to-end**.

**Acceptance Criteria:**

**Given** I am investigating an issue
**When** I search by request ID or user ID
**Then** I see the full request trace
**And** I see UI request → API → LLM provider correlation
**And** I see timing for each step
**And** I see any errors that occurred

### Story 6.6: Feature Flags Management

As an **admin**,
I want **to toggle feature flags**,
So that **I can enable/disable features without deployment**.

**Acceptance Criteria:**

**Given** I am on the admin dashboard
**When** I view the feature flags section
**Then** I see all configured feature flags
**And** I can toggle each flag on/off
**And** changes take effect immediately
**And** I see who last changed each flag and when

### Story 6.7: Kill Switch for LLM Provider

As an **admin**,
I want **to activate a kill switch for a model/provider**,
So that **I can respond to incidents quickly**.

**Acceptance Criteria:**

**Given** I am on the admin dashboard
**When** I activate the kill switch for a provider
**Then** all requests to that provider are blocked
**And** users see a friendly maintenance message
**And** the system falls back to backup provider (if configured)
**And** I can deactivate the kill switch to restore service

### Story 6.8: User Report Review

As an **admin**,
I want **to review user reports with full context**,
So that **I can take appropriate action**.

**Acceptance Criteria:**

**Given** I am on the admin reports page
**When** I view the report queue
**Then** I see pending reports sorted by date
**And** I can view the full conversation context
**And** I can mark reports as reviewed/resolved
**And** I can add notes to reports
**And** I can flag users for further review

---

## Epic 7: Advanced Features (Phase 2)

Power users get enhanced capabilities including edit/branch, file upload, and sharing.

*Note: These stories are for Phase 2 and not part of MVP.*

### Story 7.1: Edit & Branch Conversation

As a **user**,
I want **to edit a previous message and create a branch**,
So that **I can explore different conversation paths**.

**Acceptance Criteria:**

**Given** I have a conversation with multiple messages
**When** I click edit on a previous user message
**Then** I can modify the message content
**And** submitting creates a new branch from that point
**And** I can switch between branches
**And** the original conversation is preserved

### Story 7.2: File Upload for Context

As a **user**,
I want **to upload files for the AI to reference**,
So that **I can discuss documents, code, or data**.

**Acceptance Criteria:**

**Given** I am in a conversation
**When** I upload a file (drag-drop or button)
**Then** the file is processed and added to context
**And** supported formats include txt, md, pdf, code files
**And** I see a preview of the uploaded file
**And** the AI can reference the file content

### Story 7.3: Shareable Conversation Links

As a **user**,
I want **to share a conversation via link**,
So that **others can view our discussion**.

**Acceptance Criteria:**

**Given** I have a conversation
**When** I click "Share" and generate a link
**Then** I receive a unique shareable URL
**And** the link provides view-only access
**And** I can choose to redact sensitive content
**And** I can revoke the link at any time
