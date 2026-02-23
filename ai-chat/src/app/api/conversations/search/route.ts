import { auth } from '@/lib/auth/config';
import { searchConversations } from '@/lib/db/queries/conversations';
import { successResponse, errorResponse, HTTP_STATUS } from '@/lib/utils/api';

export async function GET(req: Request) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return errorResponse('AUTH_REQUIRED', 'Authentication required', HTTP_STATUS.UNAUTHORIZED);
    }

    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q');

    if (!query) {
      return errorResponse('VALIDATION_ERROR', 'Search query is required', HTTP_STATUS.BAD_REQUEST);
    }

    const conversations = await searchConversations(session.user.id, query);
    return successResponse(conversations);
  } catch (error) {
    console.error('Error searching conversations:', error);
    return errorResponse('INTERNAL_ERROR', 'Failed to search conversations', HTTP_STATUS.INTERNAL_ERROR);
  }
}
