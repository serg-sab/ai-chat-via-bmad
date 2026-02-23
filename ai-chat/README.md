# AI Chat

A modern AI chat application built with Next.js, featuring streaming responses, conversation history, and user authentication.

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

## License

MIT
