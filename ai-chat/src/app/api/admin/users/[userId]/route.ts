import { auth } from '@/lib/auth/config';
import { isAdmin } from '@/lib/auth/admin';
import { db } from '@/lib/db';
import { users } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { successResponse, errorResponse, HTTP_STATUS } from '@/lib/utils/api';

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const session = await auth();
    const { userId } = await params;
    
    if (!session?.user?.id) {
      return errorResponse('AUTH_REQUIRED', 'Authentication required', HTTP_STATUS.UNAUTHORIZED);
    }

    const admin = await isAdmin();
    if (!admin) {
      return errorResponse('FORBIDDEN', 'Admin access required', HTTP_STATUS.FORBIDDEN);
    }

    const body = await req.json();
    const { isAdmin: makeAdmin } = body;

    const [user] = await db
      .update(users)
      .set({ isAdmin: makeAdmin, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();

    return successResponse(user);
  } catch (error) {
    console.error('Error updating user:', error);
    return errorResponse('INTERNAL_ERROR', 'Failed to update user', HTTP_STATUS.INTERNAL_ERROR);
  }
}
