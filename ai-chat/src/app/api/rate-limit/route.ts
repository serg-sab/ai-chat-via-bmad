import { headers } from 'next/headers';
import { auth } from '@/lib/auth/config';
import { getRateLimitStatus } from '@/lib/rate-limit';
import { successResponse } from '@/lib/utils/api';

export async function GET() {
  const session = await auth();
  const headersList = await headers();
  const ip = headersList.get('x-forwarded-for')?.split(',')[0] || 
             headersList.get('x-real-ip') || 
             'unknown';
  
  const identifier = session?.user?.id || `ip:${ip}`;
  const isAuthenticated = !!session?.user?.id;

  const status = getRateLimitStatus(identifier, isAuthenticated);

  return successResponse({
    ...status,
    isAuthenticated,
  });
}
