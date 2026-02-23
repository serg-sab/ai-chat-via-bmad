import { auth } from '@/lib/auth/config';
import { createReport, getConversationSnapshot } from '@/lib/db/queries/reports';
import { successResponse, errorResponse, HTTP_STATUS } from '@/lib/utils/api';

export async function POST(req: Request) {
  try {
    const session = await auth();
    const body = await req.json();
    const { messageId, reason, description } = body;

    if (!messageId || !reason) {
      return errorResponse('VALIDATION_ERROR', 'Message ID and reason are required', HTTP_STATUS.BAD_REQUEST);
    }

    // Get conversation snapshot for context
    const snapshot = await getConversationSnapshot(messageId);
    
    if (!snapshot) {
      return errorResponse('NOT_FOUND', 'Message not found', HTTP_STATUS.NOT_FOUND);
    }

    const report = await createReport({
      messageId,
      userId: session?.user?.id ?? null,
      reason,
      description: description || null,
      conversationSnapshot: snapshot,
      status: 'pending',
    });

    return successResponse({ id: report.id, status: 'submitted' }, HTTP_STATUS.CREATED);
  } catch (error) {
    console.error('Error creating report:', error);
    return errorResponse('INTERNAL_ERROR', 'Failed to create report', HTTP_STATUS.INTERNAL_ERROR);
  }
}
