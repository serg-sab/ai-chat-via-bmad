import { auth } from '@/lib/auth/config';
import { redirect } from 'next/navigation';
import { SettingsForm } from '@/components/settings/SettingsForm';
import { Header } from '@/components/layout/Header';

export default async function SettingsPage() {
  const session = await auth();

  if (!session) {
    redirect('/login');
  }

  return (
    <main className="flex h-screen flex-col bg-background">
      <Header user={session.user} />
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-2xl p-6">
          <h1 className="text-2xl font-bold text-foreground mb-6">Settings</h1>
          <SettingsForm user={session.user} />
        </div>
      </div>
    </main>
  );
}
