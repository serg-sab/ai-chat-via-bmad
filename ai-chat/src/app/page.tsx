import { auth } from '@/lib/auth/config';
import { ChatContainer } from '@/components/chat/ChatContainer';
import { Header } from '@/components/layout/Header';

export default async function Home() {
  const session = await auth();

  return (
    <main className="flex h-screen flex-col bg-background">
      <Header user={session?.user ?? null} />
      <div className="flex-1 overflow-hidden">
        <ChatContainer />
      </div>
    </main>
  );
}
