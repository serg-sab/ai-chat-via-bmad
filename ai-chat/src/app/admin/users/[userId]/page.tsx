import { notFound } from 'next/navigation';
import { getUserById, getUserStats } from '@/lib/db/queries/admin';
import { UserDetail } from '@/components/admin/UserDetail';

export default async function UserDetailPage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;
  const user = await getUserById(userId);

  if (!user) {
    notFound();
  }

  const stats = await getUserStats(userId);

  return (
    <div className="p-6">
      <UserDetail user={user} stats={stats} />
    </div>
  );
}
