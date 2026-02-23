# AI Chat

A fast, reliable AI chat application built with Next.js, Tailwind CSS, and OpenAI.

## Features

- 💬 Real-time chat interface with AI assistant
- 🎨 Clean, modern UI with dark mode support
- 📋 Copy messages and code blocks
- ⚡ Fast response times with OpenAI GPT-4o-mini
- 🔄 Stop generation and start new chats
- 📱 Mobile-responsive design

## Tech Stack

- **Frontend:** Next.js 14 (App Router), React, TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **LLM:** OpenAI API (GPT-4o-mini)
- **Database:** Supabase (optional, for persistence)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy `env.example` to `.env.local` and fill in your API keys:

```bash
cp env.example .env.local
```

Required variables:
- `OPENAI_API_KEY` - Your OpenAI API key

Optional (for persistence):
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anon key

### 3. (Optional) Set up Supabase

If you want message persistence, run the SQL in `supabase-schema.sql` in your Supabase SQL Editor.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to start chatting.

## Project Structure

```
src/
├── app/
│   ├── api/chat/route.ts    # LLM proxy endpoint
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main chat page
│   └── globals.css          # Global styles
├── components/
│   ├── ChatContainer.tsx    # Main chat container
│   ├── ChatInput.tsx        # Message input component
│   └── ChatMessage.tsx      # Message display component
├── lib/
│   └── supabase.ts          # Supabase client
└── types/
    ├── chat.ts              # Chat type definitions
    └── database.ts          # Database type definitions
```

## MVP Scope

This is an MVP implementation focusing on:
- ✅ Basic chat with streaming-ready architecture
- ✅ Clean, accessible UI
- ✅ New chat functionality
- ✅ Copy messages
- ✅ Stop generation
- ⏳ Message persistence (Supabase ready)
- ⏳ Conversation history sidebar

## Next Steps (Phase 2)

- Add authentication (Supabase Auth)
- Implement conversation persistence
- Add conversation history sidebar
- Enable streaming responses (SSE)
- Add conversation search

## Deploy

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-repo/ai-chat)

## License

MIT
