import React, { useState, useEffect, useMemo } from 'react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { Project, Collaborator, User } from '../types';

interface CollaboratorEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
  allUsers: User[];
  onSave: (projectId: string, collaborators: Collaborator[]) => void;
}

const TrashIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
)

export const CollaboratorEditModal: React.FC<CollaboratorEditModalProps> = ({ isOpen, onClose, project, allUsers, onSave }) => {
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
  const [newUser, setNewUser] = useState('');

  useEffect(() => {
    if (project) {
      setCollaborators(project.collaborators);
    }
  }, [project, isOpen]);

  const totalPercentage = useMemo(() => collaborators.reduce((sum, c) => sum + c.percentage, 0), [collaborators]);

  const availableUsers = useMemo(() => {
    const collaboratorIds = new Set(collaborators.map(c => c.id));
    return allUsers.filter(u => !collaboratorIds.has(u.id));
  }, [allUsers, collaborators]);

  if (!project) return null;

  const handlePercentageChange = (userId: string, value: number) => {
    setCollaborators(prev => prev.map(c => c.id === userId ? { ...c, percentage: value } : c));
  };

  const handleRemoveCollaborator = (userId: string) => {
    setCollaborators(prev => prev.filter(c => c.id !== userId));
  };

  const handleAddCollaborator = () => {
    const userToAdd = allUsers.find(u => u.id === newUser);
    if (userToAdd && !collaborators.some(c => c.id === userToAdd.id)) {
      setCollaborators(prev => [...prev, { ...userToAdd, percentage: 0 }]);
      setNewUser('');
    }
  };

  const handleSave = () => {
    if (totalPercentage === 100) {
      onSave(project.id, collaborators);
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Manage Collaborators for "${project.title}"`}>
      <div className="space-y-4">
        {collaborators.map(collab => (
          <div key={collab.id} className="bg-surface-light p-3 rounded-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={collab.avatarUrl} alt={collab.name} className="h-10 w-10 rounded-full" />
                <div>
                  <p className="font-semibold text-text-primary">{collab.name} {collab.id === project.ownerId && '(Owner)'}</p>
                  <p className="text-sm text-text-secondary">{collab.email}</p>
                </div>
              </div>
              {collab.id !== project.ownerId && (
                <Button variant="ghost" size="sm" onClick={() => handleRemoveCollaborator(collab.id)} title="Remove">
                    <TrashIcon className="h-4 w-4 text-danger" />
                </Button>
              )}
            </div>
            <div className="flex items-center gap-3 mt-2">
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={collab.percentage} 
                onChange={(e) => handlePercentageChange(collab.id, parseInt(e.target.value, 10))}
                className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer"
              />
              <span className="font-semibold text-brand-primary w-12 text-right">{collab.percentage}%</span>
            </div>
          </div>
        ))}

        <div className="border-t border-border pt-4">
          <h4 className="font-semibold mb-2">Add New Collaborator</h4>
          <div className="flex gap-2">
            <select 
              value={newUser}
              onChange={(e) => setNewUser(e.target.value)}
              className="w-full bg-background border border-border rounded-md px-3 py-2 text-text-primary focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition"
            >
              <option value="" disabled>Select a user...</option>
              {availableUsers.map(user => (
                <option key={user.id} value={user.id}>{user.name}</option>
              ))}
            </select>
            <Button variant="secondary" onClick={handleAddCollaborator} disabled={!newUser}>Add</Button>
          </div>
        </div>

        <div className={`mt-4 p-3 rounded-md text-center font-semibold ${totalPercentage === 100 ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'}`}>
            Total Split: {totalPercentage}%
        </div>
        
        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" onClick={handleSave} disabled={totalPercentage !== 100}>Save Changes</Button>
        </div>
      </div>
    </Modal>
  );
};
