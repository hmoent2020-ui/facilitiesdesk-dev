// app/api/auth/verify/route.ts

import { NextResponse } from 'next/server';
import { AuthService } from '@/lib/auth';

export async function GET() {
  try {
    const token = await AuthService.getAuthToken();
    
    if (!token) {
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    const isValid = AuthService.verifyToken(token);

    if (!isValid) {
      await AuthService.removeAuthCookie();
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { authenticated: true },
      { status: 200 }
    );
  } catch (error) {
    console.error('Verification error:', error);
    return NextResponse.json(
      { authenticated: false },
      { status: 500 }
    );
  }
}

