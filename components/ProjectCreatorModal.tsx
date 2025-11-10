import React, { useState } from 'react';
import { Modal } from './ui/Modal';
import { Input } from './ui/Input';
import { Button } from './ui/Button';

interface ProjectCreatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProject: (title: string, description: string) => void;
}

export const ProjectCreatorModal: React.FC<ProjectCreatorModalProps> = ({ isOpen, onClose, onCreateProject }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onCreateProject(title, description);
      setTitle('');
      setDescription('');
      setError('');
      onClose();
    } else {
        setError('Project title is required.');
    }
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setTitle(e.target.value);
      if (error) setError('');
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Project">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
            <Input 
              label="Project Title" 
              id="project-title" 
              placeholder="e.g., Album Release Campaign" 
              value={title} 
              onChange={handleTitleChange}
              required 
            />
            {error && <p className="text-sm text-danger mt-1">{error}</p>}
        </div>
        <div>
          <label htmlFor="project-description" className="block text-sm font-medium text-text-secondary mb-1">Description</label>
          <textarea
            id="project-description"
            rows={4}
            className="w-full bg-background border border-border rounded-md px-3 py-2 text-text-primary focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition"
            placeholder="A short description of your project..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Create Project</Button>
        </div>
      </form>
    </Modal>
  );
};