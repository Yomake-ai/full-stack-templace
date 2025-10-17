import { NextResponse } from 'next/server';

interface SuccessResponse<T> {
  success: true;
  data: T;
}

interface ErrorResponse {
  error: string;
}

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json<SuccessResponse<T>>(
    {
      success: true,
      data,
    },
    init
  );
}

export function fail(error: string, init?: ResponseInit) {
  return NextResponse.json<ErrorResponse>(
    {
      error,
    },
    init
  );
}
