import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { ProjectCreatorModal } from './components/ProjectCreatorModal';
import { EarningsSummary } from './components/EarningsSummary';
import { CollaboratorManager } from './components/CollaboratorManager';
import { RevenueSplitChart } from './components/RevenueSplitChart';
import { TransactionHistory } from './components/TransactionHistory';
import { ConnectStripeBanner } from './components/ConnectStripeBanner';
import { CollaboratorEditModal } from './components/CollaboratorEditModal';
import { PayoutHistory } from './components/PayoutHistory';
import { GlobalAnalytics } from './components/GlobalAnalytics';
import { Card } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { Login } from './components/Login';
import { ToastContainer } from './components/ui/ToastContainer';
import type { Project, User, Collaborator, Payout, Toast } from './types';

// --- MOCK DATA ---
const MOCK_USERS_DATA: User[] = [
  { id: 'u1', name: 'Alice Johnson', email: 'alice@example.com', avatarUrl: 'https://picsum.photos/seed/alice/100', stripeAccountId: null },
  { id: 'u2', name: 'Bob Williams', email: 'bob@example.com', avatarUrl: 'https://picsum.photos/seed/bob/100', stripeAccountId: 'acct_123456' },
  { id: 'u3', name: 'Charlie Brown', email: 'charlie@example.com', avatarUrl: 'https://picsum.photos/seed/charlie/100', stripeAccountId: 'acct_789012' },
];

const MOCK_PROJECTS_DATA: Project[] = [
  {
    id: 'p1',
    title: 'Synthwave Album "Neon Dreams"',
    description: 'A collaborative album focusing on 8s retro-futuristic sounds.',
    ownerId: 'u1',
    totalRevenue: 7500,
    collaborators: [
      { ...MOCK_USERS_DATA[0], percentage: 60 },
      { ...MOCK_USERS_DATA[1], percentage: 40 },
    ],
    transactions: [
      { id: 't1', date: '2023-10-15', description: 'Bandcamp Sales', amount: 3200, status: 'Completed' },
      { id: 't2', date: '2023-10-12', description: 'Spotify Royalties', amount: 1800, status: 'Completed' },
      { id: 't3', date: '2023-10-05', description: 'Merch Sales', amount: 2500, status: 'Completed' },
      { id: 't4', date: '2023-11-01', description: 'YouTube Content ID', amount: 1200, status: 'Pending' },
    ],
    payouts: [
        { id: 'po1', collaboratorId: 'u1', amount: 3825, date: '2023-10-20', status: 'Completed' },
        { id: 'po2', collaboratorId: 'u2', amount: 2550, date: '2023-10-20', status: 'Completed' },
        { id: 'po3', collaboratorId: 'u1', amount: 675, date: '2023-11-05', status: 'Pending' },
        { id: 'po4', collaboratorId: 'u2', amount: 450, date: '2023-11-05', status: 'Pending' },
    ]
  },
  {
    id: 'p2',
    title: 'Indie Game "Pixel Quest"',
    description: 'A pixel-art adventure game with a dynamic soundtrack.',
    ownerId: 'u2',
    totalRevenue: 12800,
    collaborators: [
      { ...MOCK_USERS_DATA[1], percentage: 50 },
      { ...MOCK_USERS_DATA[0], percentage: 25 },
      { ...MOCK_USERS_DATA[2], percentage: 25 },
    ],
    transactions: [
      { id: 't5', date: '2023-10-20', description: 'Steam Sales (October)', amount: 8500, status: 'Completed' },
      { id: 't6', date: '2023-10-22', description: 'Itch.io Sales', amount: 4300, status: 'Completed' },
    ],
    payouts: [
        { id: 'po5', collaboratorId: 'u2', amount: 6400, date: '2023-11-01', status: 'Completed' },
        { id: 'po6', collaboratorId: 'u1', amount: 3200, date: '2023-11-01', status: 'Completed' },
        { id: 'po7', collaboratorId: 'u3', amount: 3200, date: '2023-11-01', status: 'Completed' },
    ]
  },
];

const PlusIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"/><path d="M12 5v14"/></svg>
)

const EmptyState: React.FC<{onAction: () => void}> = ({onAction}) => (
    <div className="text-center p-12 bg-surface rounded-lg border-2 border-dashed border-border">
        <svg className="mx-auto h-12 w-12 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        </svg>
        <h3 className="mt-2 text-lg font-medium text-text-primary">No project selected</h3>
        <p className="mt-1 text-sm text-text-secondary">Select a project from the list or create a new one to get started.</p>
        <div className="mt-6">
            <Button onClick={onAction}>
                <PlusIcon className="h-4 w-4" />
                Create Project
            </Button>
        </div>
    </div>
);

// A helper for simulating async operations
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [users, setUsers] = useState<User[]>(MOCK_USERS_DATA);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS_DATA);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>('p1');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  
  // Assume the first user is the logged-in user.
  const [currentUser, setCurrentUser] = useState(users[0]);

  const selectedProject = useMemo(() => projects.find(p => p.id === selectedProjectId), [projects, selectedProjectId]);
  const projectOwner = useMemo(() => users.find(u => u.id === selectedProject?.ownerId), [users, selectedProject]);
  const isOwnerOfSelectedProject = selectedProject?.ownerId === currentUser.id;

  // --- REAL-TIME SIMULATION ---
  useEffect(() => {
    if (!isAuthenticated || !selectedProject) return;

    const intervalId = setInterval(() => {
        const paymentAmount = parseFloat((Math.random() * (500 - 50) + 50).toFixed(2));
        const newTransaction = {
            id: `t${Date.now()}`,
            date: new Date().toISOString().split('T')[0],
            description: "Real-time Sale",
            amount: paymentAmount,
            status: 'Completed' as const,
        };
        const updatedProject = {
            ...selectedProject,
            totalRevenue: selectedProject.totalRevenue + paymentAmount,
            transactions: [newTransaction, ...selectedProject.transactions],
        };
        setProjects(prev => prev.map(p => p.id === selectedProjectId ? updatedProject : p));
        addToast(`New Sale: $${paymentAmount.toFixed(2)}`, 'success');

    }, 10000); // Add a new transaction every 10 seconds

    return () => clearInterval(intervalId);
  }, [isAuthenticated, selectedProjectId, projects]);


  const addToast = (message: string, type: Toast['type']) => {
    setToasts(prev => [...prev, { id: Date.now(), message, type }]);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };


  // --- GLOBAL ANALYTICS ---
  const globalAnalytics = useMemo(() => {
    const totalPlatformRevenue = projects.reduce((sum, p) => sum + p.totalRevenue, 0);
    
    const totalPayouts = projects
      .flatMap(p => p.payouts)
      .filter(p => p.status === 'Completed')
      .reduce((sum, p) => sum + p.amount, 0);
      
    const userTotalEarnings = projects.reduce((total, project) => {
        const userAsCollaborator = project.collaborators.find(c => c.id === currentUser.id);
        if (userAsCollaborator) {
            return total + (project.totalRevenue * (userAsCollaborator.percentage / 100));
        }
        return total;
    }, 0);

    return {
      totalProjects: projects.length,
      totalPlatformRevenue,
      totalPayouts,
      userTotalEarnings
    };
  }, [projects, currentUser.id]);


  const handleCreateProject = (title: string, description: string) => {
    try {
        if (Math.random() < 0.2) { throw new Error('Failed to save project. Please try again.'); }
        const newProject: Project = {
          id: `p${Date.now()}`,
          title,
          description,
          ownerId: currentUser.id,
          totalRevenue: 0,
          collaborators: [{...currentUser, percentage: 100}],
          transactions: [],
          payouts: [],
        };
        setProjects(prev => [...prev, newProject]);
        setSelectedProjectId(newProject.id);
        addToast(`Project "${title}" created successfully!`, 'success');
    } catch (error: any) {
        addToast(error.message, 'danger');
    }
  };
  
  const handleSaveCollaborators = (projectId: string, updatedCollaborators: Collaborator[]) => {
      try {
        if (Math.random() < 0.2) { throw new Error('Could not save collaborators. Please check your connection.'); }
        setProjects(prev => prev.map(p => p.id === projectId ? {...p, collaborators: updatedCollaborators} : p));
        addToast('Collaborators updated successfully!', 'success');
      } catch (error: any) {
        addToast(error.message, 'danger');
      }
  };

  const handleLogin = async (email: string, password: string) => {
    await sleep(500); // Simulate network latency
    if (email.toLowerCase() !== 'alice@example.com' || password !== 'password123') {
        throw new Error('Invalid email or password. Please try again.');
    }
    setIsAuthenticated(true);
  };
  
  const handleLogout = () => setIsAuthenticated(false);

  const handleConnectStripe = () => {
    try {
        if (Math.random() < 0.2) { throw new Error('Failed to connect to Stripe. Please try again later.'); }
        const updatedUser = { ...currentUser, stripeAccountId: `acct_mock_${Date.now()}`};
        setCurrentUser(updatedUser);
        setUsers(prev => prev.map(u => u.id === currentUser.id ? updatedUser : u));
        addToast("Stripe connection successful!", 'success');
    } catch (error: any) {
        addToast(error.message, 'danger');
    }
  };
  
  const handleReceivePayment = () => {
    if (!selectedProject) return;
    try {
        if (Math.random() < 0.2) { throw new Error('Payment processing failed. Please try again.'); }
        const paymentAmount = parseFloat((Math.random() * (2000 - 100) + 100).toFixed(2));
        const newTransaction = {
          id: `t${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          description: "New Web Sale",
          amount: paymentAmount,
          status: 'Completed' as const,
        };
        
        const newPayouts: Payout[] = selectedProject.collaborators.map(c => ({
            id: `po${Date.now()}${c.id}`,
            collaboratorId: c.id,
            amount: paymentAmount * (c.percentage / 100),
            date: new Date().toISOString().split('T')[0],
            status: 'Pending'
        }));

        const updatedProject = {
            ...selectedProject,
            totalRevenue: selectedProject.totalRevenue + paymentAmount,
            transactions: [newTransaction, ...selectedProject.transactions],
            payouts: [...selectedProject.payouts, ...newPayouts],
        };

        setProjects(prev => prev.map(p => p.id === selectedProjectId ? updatedProject : p));
        addToast(`Payment of $${paymentAmount.toFixed(2)} received!`, 'success');
    } catch(error: any) {
        addToast(error.message, 'danger');
    }
  };
  
  const handleProcessPayouts = () => {
    if (!selectedProject) return;
    try {
        if (Math.random() < 0.2) { throw new Error('Payout processing failed. Contact support if this persists.'); }
        const updatedPayouts = selectedProject.payouts.map(p => p.status === 'Pending' ? { ...p, status: 'Completed' as const } : p);

        setProjects(prev => prev.map(p => p.id === selectedProjectId ? {...p, payouts: updatedPayouts} : p));
        addToast("Pending payouts processed successfully!", 'success');
    } catch(error: any) {
        addToast(error.message, 'danger');
    }
  }


  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header user={currentUser} onLogout={handleLogout} />
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
      
      <main className="container mx-auto p-4 lg:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 xl:col-span-3">
                <Card className="sticky top-24">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold">Projects</h2>
                        <Button variant="ghost" size="sm" onClick={() => setIsCreateModalOpen(true)}>
                           <PlusIcon className="h-5 w-5" />
                        </Button>
                    </div>
                    <ul className="space-y-2">
                        {projects.map(project => (
                            <li key={project.id}>
                                <button 
                                    onClick={() => setSelectedProjectId(project.id)}
                                    className={`w-full text-left p-3 rounded-md transition-colors ${selectedProjectId === project.id ? 'bg-brand-primary text-white' : 'hover:bg-surface-light'}`}
                                >
                                    <p className="font-semibold">{project.title}</p>
                                    <p className={`text-sm ${selectedProjectId === project.id ? 'text-indigo-200' : 'text-text-secondary'}`}>
                                      ${project.totalRevenue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} in revenue
                                    </p>
                                </button>
                            </li>
                        ))}
                    </ul>
                </Card>
            </div>

            <div className="lg:col-span-8 xl:col-span-9 space-y-6">
              <GlobalAnalytics {...globalAnalytics} />
              
              <hr className="border-border" />
              
              {selectedProject && projectOwner ? (
                <div className="mt-6">
                  {isOwnerOfSelectedProject && !currentUser.stripeAccountId && (
                      <ConnectStripeBanner onConnect={handleConnectStripe} />
                  )}
                  <div className="animate-fadeIn mt-6">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-1">
                        <div>
                            <h1 className="text-3xl font-bold">{selectedProject.title}</h1>
                            <p className="text-text-secondary mt-1">{selectedProject.description}</p>
                        </div>
                      {isOwnerOfSelectedProject && currentUser.stripeAccountId && (
                          <div className="flex gap-2 flex-shrink-0">
                            <Button onClick={handleReceivePayment}>
                                Receive Payment
                            </Button>
                            <Button variant="secondary" onClick={handleProcessPayouts} disabled={!selectedProject.payouts.some(p => p.status === 'Pending')}>
                                Process Payouts
                            </Button>
                          </div>
                      )}
                    </div>
                  </div>
                  <div className="space-y-6 mt-6">
                    <EarningsSummary project={selectedProject} currentUser={currentUser} />
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                        <CollaboratorManager 
                            collaborators={selectedProject.collaborators} 
                            owner={projectOwner}
                            isOwner={isOwnerOfSelectedProject}
                            onEdit={() => setIsEditModalOpen(true)}
                        />
                        <RevenueSplitChart collaborators={selectedProject.collaborators} />
                    </div>
                    <TransactionHistory transactions={selectedProject.transactions} />
                    <PayoutHistory payouts={selectedProject.payouts} users={users} />
                  </div>
                </div>
              ) : (
                <div className="mt-6">
                    <EmptyState onAction={() => setIsCreateModalOpen(true)} />
                </div>
              )}
            </div>
        </div>
      </main>

      <ProjectCreatorModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        onCreateProject={handleCreateProject}
      />
      {selectedProject && (
        <CollaboratorEditModal
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
            project={selectedProject}
            allUsers={users}
            onSave={handleSaveCollaborators}
        />
      )}
    </div>
  );
}

export default App;