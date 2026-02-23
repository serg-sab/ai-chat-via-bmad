import { auth } from '@/lib/auth/config';
import { getConversationById, createMessage, getMessagesByConversationId } from '@/lib/db/queries/conversations';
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

    const messages = await getMessagesByConversationId(conversationId);
    return successResponse(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    return errorResponse('INTERNAL_ERROR', 'Failed to fetch messages', HTTP_STATUS.INTERNAL_ERROR);
  }
}

export async function POST(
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
    const { role, content } = body;

    if (!role || !content) {
      return errorResponse('VALIDATION_ERROR', 'Role and content are required', HTTP_STATUS.BAD_REQUEST);
    }

    const message = await createMessage({
      conversationId,
      role,
      content,
    });

    return successResponse(message, HTTP_STATUS.CREATED);
  } catch (error) {
    console.error('Error creating message:', error);
    return errorResponse('INTERNAL_ERROR', 'Failed to create message', HTTP_STATUS.INTERNAL_ERROR);
  }
}
