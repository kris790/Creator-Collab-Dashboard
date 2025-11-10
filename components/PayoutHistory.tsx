
import React from 'react';
import { Payout, PayoutStatus, User } from '../types';
import { Card } from './ui/Card';

interface PayoutHistoryProps {
  payouts: Payout[];
  users: User[];
}

const StatusBadge: React.FC<{ status: PayoutStatus }> = ({ status }) => {
  const statusClasses = {
    Completed: 'bg-success/20 text-success',
    Pending: 'bg-warning/20 text-warning',
    Failed: 'bg-danger/20 text-danger',
  };
  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusClasses[status]}`}>
      {status}
    </span>
  );
};

export const PayoutHistory: React.FC<PayoutHistoryProps> = ({ payouts, users }) => {
    const getUserById = (id: string) => users.find(u => u.id === id);

  return (
    <Card title="Payout History">
      <div className="overflow-x-auto">
        {payouts.length > 0 ? (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border text-text-secondary">
              <tr>
                <th className="p-3 font-medium">Date</th>
                <th className="p-3 font-medium">Collaborator</th>
                <th className="p-3 font-medium text-right">Amount</th>
                <th className="p-3 font-medium text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((payout, index) => {
                const user = getUserById(payout.collaboratorId);
                return (
                    <tr key={payout.id} className={`border-b border-border ${index % 2 === 0 ? 'bg-surface' : 'bg-surface-light/30'}`}>
                    <td className="p-3 whitespace-nowrap">{payout.date}</td>
                    <td className="p-3">
                        <div className="flex items-center gap-2">
                            <img src={user?.avatarUrl} alt={user?.name} className="h-6 w-6 rounded-full" />
                            <span>{user?.name || 'Unknown User'}</span>
                        </div>
                    </td>
                    <td className="p-3 text-right font-mono">${payout.amount.toFixed(2)}</td>
                    <td className="p-3 text-center"><StatusBadge status={payout.status} /></td>
                    </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="text-center text-text-secondary py-12">
            <p>No payouts have been processed for this project yet.</p>
          </div>
        )}
      </div>
    </Card>
  );
};
