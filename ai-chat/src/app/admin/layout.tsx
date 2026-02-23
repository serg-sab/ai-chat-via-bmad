import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth/config';
import { isAdmin } from '@/lib/auth/admin';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  
  if (!session?.user) {
    redirect('/login');
  }

  const admin = await isAdmin();
  if (!admin) {
    redirect('/');
  }

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar user={session.user} />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
