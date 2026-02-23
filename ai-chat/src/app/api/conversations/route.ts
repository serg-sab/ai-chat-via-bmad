import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth/config';
import { createConversation, getConversationsByUserId } from '@/lib/db/queries/conversations';
import { successResponse, errorResponse, HTTP_STATUS } from '@/lib/utils/api';

export async function GET() {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return errorResponse('AUTH_REQUIRED', 'Authentication required', HTTP_STATUS.UNAUTHORIZED);
    }

    const conversations = await getConversationsByUserId(session.user.id);
    return successResponse(conversations);
  } catch (error) {
    console.error('Error fetching conversations:', error);
    return errorResponse('INTERNAL_ERROR', 'Failed to fetch conversations', HTTP_STATUS.INTERNAL_ERROR);
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return errorResponse('AUTH_REQUIRED', 'Authentication required', HTTP_STATUS.UNAUTHORIZED);
    }

    const body = await req.json();
    const { title, model } = body;

    const conversation = await createConversation({
      userId: session.user.id,
      title: title || 'New Conversation',
      model: model || 'gpt-4o-mini',
    });

    return successResponse(conversation, HTTP_STATUS.CREATED);
  } catch (error) {
    console.error('Error creating conversation:', error);
    return errorResponse('INTERNAL_ERROR', 'Failed to create conversation', HTTP_STATUS.INTERNAL_ERROR);
  }
}
