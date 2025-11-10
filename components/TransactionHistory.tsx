
import React from 'react';
import { Transaction, TransactionStatus } from '../types';
import { Card } from './ui/Card';

interface TransactionHistoryProps {
  transactions: Transaction[];
}

const StatusBadge: React.FC<{ status: TransactionStatus }> = ({ status }) => {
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

export const TransactionHistory: React.FC<TransactionHistoryProps> = ({ transactions }) => {
  return (
    <Card title="Transaction History">
      <div className="overflow-x-auto">
        {transactions.length > 0 ? (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border text-text-secondary">
              <tr>
                <th className="p-3 font-medium">Date</th>
                <th className="p-3 font-medium">Description</th>
                <th className="p-3 font-medium text-right">Amount</th>
                <th className="p-3 font-medium text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, index) => (
                <tr 
                    key={tx.id} 
                    className={`border-b border-border transition-colors duration-300 ${index === 0 ? 'animate-pulseBg' : ''} ${index % 2 === 0 ? 'bg-surface' : 'bg-surface-light/30'}`}
                >
                  <td className="p-3 whitespace-nowrap">{tx.date}</td>
                  <td className="p-3">{tx.description}</td>
                  <td className="p-3 text-right font-mono">${tx.amount.toFixed(2)}</td>
                  <td className="p-3 text-center"><StatusBadge status={tx.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center text-text-secondary py-12">
            <p>No transactions yet for this project.</p>
          </div>
        )}
      </div>
    </Card>
  );
};