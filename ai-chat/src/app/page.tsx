import { auth } from '@/lib/auth/config';
import { ChatPage } from '@/components/chat/ChatPage';
import { Header } from '@/components/layout/Header';

export default async function Home() {
  const session = await auth();

  return (
    <main className="flex h-screen flex-col bg-background">
      <Header user={session?.user ?? null} />
      <ChatPage user={session?.user ?? null} />
    </main>
  );
}
