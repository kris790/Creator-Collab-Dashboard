
import React from 'react';
import { User, Project } from '../types';
import { SummaryCard } from './ui/SummaryCard';

const DollarSignIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
)

const TrendingUpIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
)

const UserIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
)

export const EarningsSummary: React.FC<{ project: Project; currentUser: User; }> = ({ project, currentUser }) => {
  const userSharePercentage = project.collaborators.find(c => c.id === currentUser.id)?.percentage || 0;
  const userEarnings = (project.totalRevenue * userSharePercentage) / 100;

  const totalPayouts = project.payouts
    .filter(p => p.status === 'Completed')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <SummaryCard 
        title="Total Project Revenue" 
        value={`$${project.totalRevenue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`}
        icon={<DollarSignIcon className="h-6 w-6 text-brand-primary" />}
      />
      <SummaryCard 
        title="Completed Payouts" 
        value={`$${totalPayouts.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`}
        icon={<TrendingUpIcon className="h-6 w-6 text-success" />}
      />
      <SummaryCard 
        title="Your Project Share" 
        value={`$${userEarnings.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`}
        icon={<UserIcon className="h-6 w-6 text-brand-secondary" />}
      />
    </div>
  );
};
