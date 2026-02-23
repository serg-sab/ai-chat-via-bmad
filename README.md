# AI Chat

A modern AI chat application built with Next.js, featuring streaming responses, conversation history, and user authentication.

![AI Chat Screenshot](docs/screenshot.png)

## Features

- **Streaming AI Responses** - Real-time token streaming with stop/regenerate
- **Markdown & Code Blocks** - Syntax highlighting with copy button
- **Authentication** - Google OAuth and Magic Link email
- **Conversation History** - Persistent chat history with search
- **Rate Limiting** - Anonymous (5/hr) and authenticated (50/hr) limits
- **Content Moderation** - Input filtering and report system
- **Admin Dashboard** - Usage stats, report queue, user management

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **Database:** PostgreSQL with Drizzle ORM
- **Auth:** NextAuth.js (Google OAuth + Magic Link)
- **AI:** Vercel AI SDK with OpenAI
- **State:** Zustand + TanStack Query
- **Styling:** Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- OpenAI API key

### Setup

1. Clone and install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Configure your `.env.local`:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/ai_chat
NEXTAUTH_SECRET=your-secret-key-at-least-32-characters-long
OPENAI_API_KEY=sk-...
```

4. Push database schema:

```bash
npm run db:push
```

5. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Database Commands

- `npm run db:generate` - Generate migrations
- `npm run db:migrate` - Run migrations
- `npm run db:push` - Push schema to database (dev)
- `npm run db:studio` - Open Drizzle Studio

## Project Structure

```
src/
├── app/           # Next.js App Router pages
├── components/    # React components
├── config/        # App configuration
├── hooks/         # Custom React hooks
├── lib/           # Utilities and database
├── stores/        # Zustand stores
└── types/         # TypeScript types
```

## Documentation

For detailed implementation guide covering all 6 epics and 39 user stories, see:

**[Development Guide](docs/DEVELOPMENT_GUIDE.md)**

## License

MIT
