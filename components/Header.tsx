import React from 'react';
import { User } from '../types';
import { Button } from './ui/Button';

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

const LogoIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
)

const LogoutIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
)

export const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  return (
    <header className="bg-surface border-b border-border p-4 sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
            <LogoIcon className="h-8 w-8 text-brand-primary" />
            <h1 className="text-xl font-bold text-text-primary">CreatorCollab</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-text-secondary hidden sm:block">{user.name}</span>
          <img src={user.avatarUrl} alt={user.name} className="h-9 w-9 rounded-full" />
          <Button variant="ghost" onClick={onLogout} className="px-2" title="Logout">
            <LogoutIcon className="h-5 w-5 text-text-secondary hover:text-text-primary" />
          </Button>
        </div>
      </div>
    </header>
  );
};
