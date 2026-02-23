import { auth } from '@/lib/auth/config';
import { isAdmin } from '@/lib/auth/admin';
import { updateReport } from '@/lib/db/queries/admin';
import { successResponse, errorResponse, HTTP_STATUS } from '@/lib/utils/api';

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ reportId: string }> }
) {
  try {
    const session = await auth();
    const { reportId } = await params;
    
    if (!session?.user?.id) {
      return errorResponse('AUTH_REQUIRED', 'Authentication required', HTTP_STATUS.UNAUTHORIZED);
    }

    const admin = await isAdmin();
    if (!admin) {
      return errorResponse('FORBIDDEN', 'Admin access required', HTTP_STATUS.FORBIDDEN);
    }

    const body = await req.json();
    const { status, reviewNotes } = body;

    if (!status) {
      return errorResponse('VALIDATION_ERROR', 'Status is required', HTTP_STATUS.BAD_REQUEST);
    }

    const report = await updateReport(reportId, {
      status,
      reviewedBy: session.user.id,
      reviewNotes,
    });

    return successResponse(report);
  } catch (error) {
    console.error('Error updating report:', error);
    return errorResponse('INTERNAL_ERROR', 'Failed to update report', HTTP_STATUS.INTERNAL_ERROR);
  }
}
