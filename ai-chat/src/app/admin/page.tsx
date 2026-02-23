import { getDashboardStats } from '@/lib/db/queries/admin';
import { Users, MessageSquare, Flag, TrendingUp } from 'lucide-react';

export default async function AdminDashboard() {
  const stats = await getDashboardStats();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-foreground mb-6">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Users"
          value={stats.totals.users}
          subtitle={`+${stats.last24h.newUsers} today`}
          icon={Users}
        />
        <StatCard
          title="Conversations"
          value={stats.totals.conversations}
          subtitle={`+${stats.last24h.newConversations} today`}
          icon={MessageSquare}
        />
        <StatCard
          title="Messages"
          value={stats.totals.messages}
          subtitle={`+${stats.last24h.newMessages} today`}
          icon={TrendingUp}
        />
        <StatCard
          title="Pending Reports"
          value={stats.totals.pendingReports}
          subtitle="Requires review"
          icon={Flag}
          highlight={stats.totals.pendingReports > 0}
        />
      </div>

      {/* 7-Day Summary */}
      <div className="rounded-lg border border-border bg-muted/30 p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Last 7 Days</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-3xl font-bold text-foreground">{stats.last7d.newUsers}</p>
            <p className="text-sm text-muted-foreground">New Users</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-foreground">{stats.last7d.newConversations}</p>
            <p className="text-sm text-muted-foreground">New Conversations</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-foreground">
              {stats.totals.conversations > 0 
                ? (stats.totals.messages / stats.totals.conversations).toFixed(1)
                : '0'}
            </p>
            <p className="text-sm text-muted-foreground">Avg Messages/Conversation</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  highlight = false,
}: {
  title: string;
  value: number;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  highlight?: boolean;
}) {
  return (
    <div className={`rounded-lg border p-4 ${
      highlight ? 'border-destructive/50 bg-destructive/5' : 'border-border bg-muted/30'
    }`}>
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{title}</p>
        <Icon className={`h-5 w-5 ${highlight ? 'text-destructive' : 'text-muted-foreground'}`} />
      </div>
      <p className="text-3xl font-bold text-foreground mt-2">{value.toLocaleString()}</p>
      <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
    </div>
  );
}
