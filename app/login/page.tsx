'use client';

import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Lock, User, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import Image from 'next/image';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  
  const { login, isLoading, error, clearError } = useAuth();

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        clearError();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, clearError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login({ username, password });
  };

  const isFormValid = username.trim() !== '' && password.trim() !== '';

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-sunken p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo and Title */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center rounded-2xl shadow-lg mb-4 transform hover:scale-105 transition-transform">
            <Image
              className="text-white"
              src="/images/logo.png"
              alt="Facilities Desk Logo"
              width={80}
              height={80}
            />
          </div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Facilities Desk
          </h1>
          <p className="text-text-secondary">Sign in to manage your facilities</p>
        </div>

        {/* Login Card */}
        <div className="bg-card rounded-2xl shadow-xl overflow-hidden border border-border">
          {/* Card Header */}
          <div className="gradient-primary px-6 py-4">
            <h2 className="text-xl font-semibold text-primary-foreground">Login</h2>
          </div>

          {/* Form */}
          <div className="p-6 space-y-5">
            {/* Error Alert */}
            {error && (
              <div className="flex items-start gap-3 p-4 bg-destructive-muted border border-destructive/20 rounded-lg animate-shake">
                <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-destructive font-medium">{error}</p>
                </div>
              </div>
            )}

            {/* Username Field */}
            <div className="space-y-2">
              <label htmlFor="username" className="block text-sm font-medium text-text-primary">
                Username <span className="text-destructive">*</span>
              </label>
              <div className={`relative group ${focusedField === 'username' ? 'ring-2 ring-ring rounded-lg' : ''}`}>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className={`w-5 h-5 transition-base ${focusedField === 'username' ? 'text-primary' : 'text-text-tertiary'}`} />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onFocus={() => setFocusedField('username')}
                  onBlur={() => setFocusedField(null)}
                  className="
                    block w-full pl-10 pr-4 py-3 
                    border border-input rounded-lg 
                    focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent 
                    transition-base 
                    bg-muted focus:bg-background 
                    text-text-primary 
                    placeholder:text-text-tertiary
                  "
                  placeholder="Enter your username"
                  disabled={isLoading}
                  autoComplete="username"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-text-primary">
                Password <span className="text-destructive">*</span>
              </label>
              <div className={`relative group ${focusedField === 'password' ? 'ring-2 ring-ring rounded-lg' : ''}`}>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className={`w-5 h-5 transition-base ${focusedField === 'password' ? 'text-primary' : 'text-text-tertiary'}`} />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && isFormValid && !isLoading) {
                      handleSubmit(e);
                    }
                  }}
                  className="
                    block w-full pl-10 pr-12 py-3 
                    border border-input rounded-lg 
                    focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent 
                    transition-base 
                    bg-muted focus:bg-background 
                    text-text-primary 
                    placeholder:text-text-tertiary
                  "
                  placeholder="Enter your password"
                  disabled={isLoading}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center hover:bg-muted rounded-r-lg transition-base"
                  disabled={isLoading}
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-text-secondary hover:text-text-primary" />
                  ) : (
                    <Eye className="w-5 h-5 text-text-secondary hover:text-text-primary" />
                  )}
                </button>
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className="flex items-center justify-end">
              <button
                type="button"
                className="text-sm text-primary hover:text-primary-hover font-medium transition-base hover:underline"
                disabled={isLoading}
                onClick={() => alert('Please contact your system administrator')}
              >
                I forgot my password
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isLoading || !isFormValid}
              className="
                w-full flex items-center justify-center gap-2 
                gradient-primary text-primary-foreground 
                font-semibold py-3 px-4 rounded-lg 
                hover:opacity-90 
                focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 
                disabled:opacity-50 disabled:cursor-not-allowed 
                transform hover:scale-[1.02] active:scale-[0.98] 
                transition-base shadow-lg hover:shadow-xl
              "
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  <span>Login</span>
                </>
              )}
            </button>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-muted border-t border-border">
            <p className="text-xs text-center text-text-secondary">
              Protected by industry-standard security measures
            </p>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-text-secondary">
            Need help? Contact your system administrator
          </p>
          <p className="text-xs text-text-tertiary mt-2">
            © {new Date().getFullYear()} Max-Migold Facilities Desk. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}