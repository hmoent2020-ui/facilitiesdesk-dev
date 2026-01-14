// app/api/auth/logout/route.ts
import { NextResponse } from 'next/server';
import { AuthService } from '@/lib/auth';

export async function POST() {
  try {
    await AuthService.removeAuthCookie();
    
    return NextResponse.json(
      { success: true, message: 'Logout successful' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred during logout' },
      { status: 500 }
    );
  }
}