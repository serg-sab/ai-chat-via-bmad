import { auth } from '@/lib/auth/config';
import { 
  getConversationById, 
  updateConversation, 
  deleteConversation,
  restoreConversation 
} from '@/lib/db/queries/conversations';
import { successResponse, errorResponse, HTTP_STATUS } from '@/lib/utils/api';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ conversationId: string }> }
) {
  try {
    const session = await auth();
    const { conversationId } = await params;
    
    if (!session?.user?.id) {
      return errorResponse('AUTH_REQUIRED', 'Authentication required', HTTP_STATUS.UNAUTHORIZED);
    }

    const conversation = await getConversationById(conversationId);
    
    if (!conversation) {
      return errorResponse('NOT_FOUND', 'Conversation not found', HTTP_STATUS.NOT_FOUND);
    }

    if (conversation.userId !== session.user.id) {
      return errorResponse('FORBIDDEN', 'Access denied', HTTP_STATUS.FORBIDDEN);
    }

    return successResponse(conversation);
  } catch (error) {
    console.error('Error fetching conversation:', error);
    return errorResponse('INTERNAL_ERROR', 'Failed to fetch conversation', HTTP_STATUS.INTERNAL_ERROR);
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ conversationId: string }> }
) {
  try {
    const session = await auth();
    const { conversationId } = await params;
    
    if (!session?.user?.id) {
      return errorResponse('AUTH_REQUIRED', 'Authentication required', HTTP_STATUS.UNAUTHORIZED);
    }

    const conversation = await getConversationById(conversationId);
    
    if (!conversation) {
      return errorResponse('NOT_FOUND', 'Conversation not found', HTTP_STATUS.NOT_FOUND);
    }

    if (conversation.userId !== session.user.id) {
      return errorResponse('FORBIDDEN', 'Access denied', HTTP_STATUS.FORBIDDEN);
    }

    const body = await req.json();
    const { title, restore } = body;

    let updated;
    if (restore) {
      updated = await restoreConversation(conversationId);
    } else {
      updated = await updateConversation(conversationId, { title });
    }

    return successResponse(updated);
  } catch (error) {
    console.error('Error updating conversation:', error);
    return errorResponse('INTERNAL_ERROR', 'Failed to update conversation', HTTP_STATUS.INTERNAL_ERROR);
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ conversationId: string }> }
) {
  try {
    const session = await auth();
    const { conversationId } = await params;
    
    if (!session?.user?.id) {
      return errorResponse('AUTH_REQUIRED', 'Authentication required', HTTP_STATUS.UNAUTHORIZED);
    }

    const conversation = await getConversationById(conversationId);
    
    if (!conversation) {
      return errorResponse('NOT_FOUND', 'Conversation not found', HTTP_STATUS.NOT_FOUND);
    }

    if (conversation.userId !== session.user.id) {
      return errorResponse('FORBIDDEN', 'Access denied', HTTP_STATUS.FORBIDDEN);
    }

    await deleteConversation(conversationId);
    return successResponse({ deleted: true });
  } catch (error) {
    console.error('Error deleting conversation:', error);
    return errorResponse('INTERNAL_ERROR', 'Failed to delete conversation', HTTP_STATUS.INTERNAL_ERROR);
  }
}
