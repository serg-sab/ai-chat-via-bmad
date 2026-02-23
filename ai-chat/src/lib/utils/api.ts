import { NextResponse } from 'next/server';
import type { ApiResponse, ApiError, ErrorCode } from '@/types';

export function successResponse<T>(data: T, status = 200) {
  return NextResponse.json<ApiResponse<T>>(
    { data, error: null },
    { status }
  );
}

export function errorResponse(code: ErrorCode, message: string, status = 400) {
  const error: ApiError = { code, message };
  return NextResponse.json<ApiResponse<null>>(
    { data: null, error },
    { status }
  );
}

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_ERROR: 500,
} as const;
