import { Bell, Calendar, Menu, Settings, User } from "lucide-react";
import Image from "next/image";
import { LogoutButton } from "./LogoutButton";
import { ThemeToggle, ThemeToggleSimple } from "./theme/ThemeToggle";

export const Header: React.FC<{ onMenuToggle: () => void }> = ({ onMenuToggle }) => {
  return (
    <header className="bg-card border-b border-border shadow-sm z-30 relative">
      <div className="flex items-center justify-between px-4 lg:px-6 py-3">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-2 hover:bg-muted rounded-lg transition-base focus-ring"
            aria-label="Toggle menu"
          >
            <Menu size={24} className="text-text-primary" />
          </button>
          
          <div className="flex items-center gap-3">
            <Image 
              src="/images/logo.png" 
              width={100} 
              height={100} 
              alt="OpenMAINT logo" 
              className="h-8 w-auto"
            />
            <h1 className="text-xl lg:text-2xl font-semibold text-gradient-primary">
              Facilities Desk
            </h1>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 lg:gap-3">
          {/* Calendar Button */}
          <button 
            className="p-2 hover:bg-muted rounded-lg transition-base group focus-ring"
            aria-label="Calendar"
            title="View calendar"
          >
            <Calendar size={20} className="text-text-secondary group-hover:text-secondary" />
          </button>

          {/* Notifications Button */}
          <button 
            className="p-2 hover:bg-muted rounded-lg transition-base relative group focus-ring"
            aria-label="Notifications"
            title="View notifications"
          >
            <Bell size={20} className="text-text-secondary group-hover:text-secondary" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full ring-2 ring-card"></span>
          </button>

          {/* Settings Button - Hidden on mobile */}
          <button 
            className="p-2 hover:bg-muted rounded-lg transition-base group hidden sm:block focus-ring"
            aria-label="Settings"
            title="Open settings"
          >
            <Settings size={20} className="text-text-secondary group-hover:text-secondary" />
          </button>

          {/* Theme Toggle - Full on desktop, simple on mobile */}
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
          <div className="lg:hidden">
            <ThemeToggleSimple />
          </div>

          {/* User Info - Hidden on mobile */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-muted rounded-lg border border-border">
            <User size={18} className="text-text-secondary" />
            <span className="text-sm font-medium text-text-primary">Super user</span>
          </div>

          {/* Logout Button - Hidden on mobile */}
          <div className="hidden sm:block">
            <LogoutButton className="p-2 hover:bg-destructive-muted rounded-lg transition-base group focus-ring" />
          </div>
        </div>
      </div>
    </header>
  );
};