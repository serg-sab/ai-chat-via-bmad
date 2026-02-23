import { getAllUsers } from '@/lib/db/queries/admin';
import { UsersList } from '@/components/admin/UsersList';

export default async function UsersPage() {
  const users = await getAllUsers();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-foreground mb-6">Users</h1>
      <UsersList users={users} />
    </div>
  );
}
