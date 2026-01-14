// lib/auth.ts

import { cookies } from 'next/headers';
import crypto from 'crypto';

export interface AuthCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  token?: string;
}

export class AuthService {
  private static readonly TOKEN_NAME = 'auth-token';
  private static readonly TOKEN_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

  static async validateCredentials(
    username: string,
    password: string
  ): Promise<boolean> {
    const validUsername = process.env.ADMIN_USERNAME;
    const validPassword = process.env.ADMIN_PASSWORD;

    if (!validUsername || !validPassword) {
      throw new Error('Authentication credentials not configured');
    }

    return username === validUsername && password === validPassword;
  }

  static generateToken(username: string): string {
    const timestamp = Date.now();
    const secret = process.env.NEXTAUTH_SECRET || 'fallback-secret';
    const data = `${username}:${timestamp}`;
    
    const hash = crypto
      .createHmac('sha256', secret)
      .update(data)
      .digest('hex');

    return Buffer.from(`${data}:${hash}`).toString('base64');
  }

  static verifyToken(token: string): boolean {
    try {
      const decoded = Buffer.from(token, 'base64').toString('utf-8');
      const [username, timestamp, hash] = decoded.split(':');
      
      const secret = process.env.NEXTAUTH_SECRET || 'fallback-secret';
      const data = `${username}:${timestamp}`;
      
      const expectedHash = crypto
        .createHmac('sha256', secret)
        .update(data)
        .digest('hex');

      if (hash !== expectedHash) {
        return false;
      }

      const tokenAge = Date.now() - parseInt(timestamp);
      const maxAge = this.TOKEN_MAX_AGE * 1000;
      
      return tokenAge < maxAge;
    } catch {
      return false;
    }
  }

  static async setAuthCookie(token: string): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.set(this.TOKEN_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: this.TOKEN_MAX_AGE,
      path: '/',
    });
  }

  static async removeAuthCookie(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete(this.TOKEN_NAME);
  }

  static async getAuthToken(): Promise<string | undefined> {
    const cookieStore = await cookies();
    return cookieStore.get(this.TOKEN_NAME)?.value;
  }
}