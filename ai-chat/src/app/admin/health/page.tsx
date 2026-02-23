import { SystemHealth } from '@/components/admin/SystemHealth';

export default function HealthPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-foreground mb-6">System Health</h1>
      <SystemHealth />
    </div>
  );
}
