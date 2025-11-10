
export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  stripeAccountId?: string | null;
}

export interface Collaborator extends User {
  percentage: number;
}

export type TransactionStatus = 'Completed' | 'Pending' | 'Failed';
export type PayoutStatus = 'Completed' | 'Pending' | 'Failed';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: TransactionStatus;
}

export interface Payout {
    id: string;
    collaboratorId: string;
    amount: number;
    date: string;
    status: PayoutStatus;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  ownerId: string;
  collaborators: Collaborator[];
  transactions: Transaction[];
  payouts: Payout[];
  totalRevenue: number;
}

export interface Toast {
    id: number;
    message: string;
    type: 'success' | 'danger' | 'warning' | 'info';
}