// components/LogoutButton.tsx

'use client';

import React from 'react';
import { LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export const LogoutButton: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { logout, isLoading } = useAuth();

  return (
    <button
      onClick={logout}
      disabled={isLoading}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      <LogOut className="w-4 h-4" />
      {/* <span>{isLoading ? 'Logging out...' : 'Logout'}</span> */}
    </button>
  );
};