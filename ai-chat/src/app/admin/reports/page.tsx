import { getReportsWithDetails } from '@/lib/db/queries/admin';
import { ReportsList } from '@/components/admin/ReportsList';

export default async function ReportsPage() {
  const reports = await getReportsWithDetails();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-foreground mb-6">Reports</h1>
      <ReportsList reports={reports} />
    </div>
  );
}
