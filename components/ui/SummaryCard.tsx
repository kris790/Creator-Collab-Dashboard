import React from 'react';
import { Card } from './Card';

interface SummaryCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  className?: string;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, icon, className }) => (
  <Card className={`flex-1 ${className}`}>
    <div className="flex items-center justify-between">
        <div>
            <p className="text-sm text-text-secondary">{title}</p>
            <p className="text-2xl font-bold text-text-primary">{value}</p>
        </div>
        <div className="bg-surface-light p-3 rounded-full">{icon}</div>
    </div>
  </Card>
);
