import React from 'react';
import { Collaborator, User } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

interface CollaboratorManagerProps {
  collaborators: Collaborator[];
  owner: User;
  onEdit: () => void;
  isOwner: boolean;
}

const EditIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
)

export const CollaboratorManager: React.FC<CollaboratorManagerProps> = ({ collaborators, owner, onEdit, isOwner }) => {
  const allMembers = [
    { ...owner, percentage: collaborators.find(c => c.id === owner.id)?.percentage || 0, isOwner: true },
    ...collaborators.filter(c => c.id !== owner.id).map(c => ({...c, isOwner: false}))
  ];
  
  return (
    <Card>
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Collaborators</h3>
            {isOwner && (
              <Button variant="secondary" size="sm" onClick={onEdit}>
                  <EditIcon className="h-4 w-4" /> Manage
              </Button>
            )}
        </div>
      <ul className="space-y-3">
        {allMembers.map((collab) => (
          <li key={collab.id} className="flex items-center justify-between bg-surface-light p-3 rounded-md">
            <div className="flex items-center gap-3">
              <img src={collab.avatarUrl} alt={collab.name} className="h-10 w-10 rounded-full" />
              <div>
                <p className="font-semibold text-text-primary">{collab.name} {collab.isOwner && '(Owner)'}</p>
                <p className="text-sm text-text-secondary">{collab.email}</p>
              </div>
            </div>
            <div className="text-lg font-semibold text-brand-primary">
              {collab.percentage}%
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
};