import React from 'react';
import { SummaryCard } from './ui/SummaryCard';

const FolderIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L8.6 3.3A2 2 0 0 0 6.9 2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16z"/></svg>
)

const DollarSignIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
)

const TrendingUpIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
)

const UserIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
)


interface GlobalAnalyticsProps {
    totalProjects: number;
    totalPlatformRevenue: number;
    totalPayouts: number;
    userTotalEarnings: number;
}

export const GlobalAnalytics: React.FC<GlobalAnalyticsProps> = ({
    totalProjects,
    totalPlatformRevenue,
    totalPayouts,
    userTotalEarnings,
}) => {
  return (
    <div className="mb-6 animate-fadeIn">
        <h2 className="text-xl font-bold mb-4">Platform Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <SummaryCard 
                title="Total Projects" 
                value={totalProjects.toString()}
                icon={<FolderIcon className="h-6 w-6 text-indigo-400" />}
            />
            <SummaryCard 
                title="Platform Revenue" 
                value={`$${totalPlatformRevenue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`}
                icon={<DollarSignIcon className="h-6 w-6 text-brand-primary" />}
            />
             <SummaryCard 
                title="Total Payouts" 
                value={`$${totalPayouts.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`}
                icon={<TrendingUpIcon className="h-6 w-6 text-success" />}
            />
            <SummaryCard 
                title="Your Total Earnings" 
                value={`$${userTotalEarnings.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`}
                icon={<UserIcon className="h-6 w-6 text-brand-secondary" />}
            />
        </div>
    </div>
  );
};
