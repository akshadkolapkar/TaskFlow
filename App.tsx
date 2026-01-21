
import React, { useState, useEffect } from 'react';
import { 
  Layout, LayoutGrid, CheckSquare, Settings, Bell, Search, Plus, 
  Moon, Sun, PieChart, LogOut, User as UserIcon, ChevronLeft, X
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import KanbanBoard from './components/KanbanBoard';
import AuthView from './components/AuthView';
import ProfileDashboard from './components/ProfileDashboard';
import Insights from './components/Insights';
import ProjectDetail from './components/ProjectDetail';
import CreateTaskModal from './components/CreateTaskModal';
import { User, Project, Task, TaskPriority } from './types';

const INITIAL_TASKS: Task[] = [
  { id: 't1', title: 'Finalize UI Components', description: 'Ensure all glassmorphic components meet accessibility guidelines.', status: 'Todo', priority: 'High', assigneeId: 'u1', projectId: 'p1', createdAt: new Date().toISOString() },
  { id: 't2', title: 'Socket Integration', description: 'Hook up the task:moved event to the backend emitter.', status: 'In-Progress', priority: 'Urgent', assigneeId: 'u2', projectId: 'p1', createdAt: new Date().toISOString() },
  { id: 't3', title: 'Asset Export', description: 'Export all icons and logos in SVG format.', status: 'Done', priority: 'Low', assigneeId: 'u1', projectId: 'p1', createdAt: new Date().toISOString() }
];

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'kanban' | 'tasks' | 'profile' | 'insights'>('dashboard');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  useEffect(() => {
    const savedUser = localStorage.getItem('offbit_user');
    if (savedUser) setUser(JSON.parse(savedUser));
    
    const savedTheme = localStorage.getItem('offbit_theme') as 'dark' | 'light';
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.className = savedTheme;
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('offbit_theme', newTheme);
    document.documentElement.className = newTheme;
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('offbit_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('offbit_user');
    setActiveTab('dashboard');
  };

  const handleAddTask = (taskData: { title: string; description: string; priority: TaskPriority; assigneeId: string }) => {
    const newTask: Task = {
      id: `t${Date.now()}`,
      ...taskData,
      status: 'Todo',
      projectId: 'p1',
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
    setIsTaskModalOpen(false);
  };

  if (!user) return <AuthView onLogin={handleLogin} />;

  return (
    <div className="flex flex-col h-screen overflow-hidden max-w-md mx-auto relative shadow-2xl border-x border-white/5 bg-white dark:bg-black transition-colors duration-500">
      
      {/* Dynamic Header */}
      <header className="px-6 pt-12 pb-4 flex items-center justify-between z-20">
        {selectedProject ? (
          <button onClick={() => setSelectedProject(null)} className="flex items-center gap-2 group">
            <div className="p-2 glass-card rounded-xl group-active:scale-90">
              <ChevronLeft size={20} className="text-cyan-500" />
            </div>
            <span className="font-geist font-bold">Back</span>
          </button>
        ) : (
          <div>
            <p className="text-slate-500 dark:text-slate-500 text-[10px] font-geist tracking-widest uppercase font-black">OffBit Tech</p>
            <h1 className="text-2xl font-black font-geist tracking-tight dark:text-white">TaskFlow</h1>
          </div>
        )}
        
        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} className="p-2 glass-card rounded-xl">
            {theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-700" />}
          </button>
          <button className="p-2 glass-card rounded-xl relative">
            <Bell size={18} className="text-cyan-500" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-black"></span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-32 px-6 page-transition">
        {selectedProject ? (
          <ProjectDetail project={selectedProject} onUpdate={() => {}} />
        ) : (
          <>
            {activeTab === 'dashboard' && <Dashboard user={user} onProjectClick={setSelectedProject} />}
            {activeTab === 'kanban' && <KanbanBoard tasks={tasks} onTasksChange={setTasks} />}
            {activeTab === 'insights' && <Insights />}
            {activeTab === 'profile' && <ProfileDashboard user={user} onLogout={handleLogout} />}
            {activeTab === 'tasks' && (
              <div className="flex flex-col items-center justify-center h-full opacity-50 space-y-4">
                 <CheckSquare size={64} className="text-slate-400" />
                 <p className="font-geist">Queue Active</p>
              </div>
            )}
          </>
        )}
      </main>

      {/* FAB - Logic restricted to Kanban/Home for context */}
      <button 
        onClick={() => setIsTaskModalOpen(true)}
        className="fixed bottom-28 right-8 w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-cyan-400 shadow-dimensional-cyan flex items-center justify-center z-30 active:scale-90 transition-transform hover:shadow-cyan-500/40"
      >
        <Plus size={28} className="text-black font-black" />
      </button>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 dark:bg-black/90 backdrop-blur-3xl border-t border-slate-200 dark:border-white/5 px-6 pt-4 pb-10 flex justify-between items-center z-40">
        <NavButton active={activeTab === 'dashboard'} onClick={() => {setActiveTab('dashboard'); setSelectedProject(null);}} icon={<LayoutGrid size={22} />} label="Home" />
        <NavButton active={activeTab === 'kanban'} onClick={() => {setActiveTab('kanban'); setSelectedProject(null);}} icon={<Layout size={22} />} label="Boards" />
        <NavButton active={activeTab === 'insights'} onClick={() => {setActiveTab('insights'); setSelectedProject(null);}} icon={<PieChart size={22} />} label="Stats" />
        <NavButton active={activeTab === 'profile'} onClick={() => {setActiveTab('profile'); setSelectedProject(null);}} icon={<UserIcon size={22} />} label="User" />
      </nav>

      {/* Modals */}
      {isTaskModalOpen && (
        <CreateTaskModal 
          isOpen={isTaskModalOpen} 
          onClose={() => setIsTaskModalOpen(false)} 
          onSubmit={handleAddTask} 
        />
      )}
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${active ? 'text-cyan-500' : 'text-slate-500'}`}>
    <div className={`p-2 rounded-xl transition-all ${active ? 'bg-cyan-500/10 shadow-lg' : ''}`}>{icon}</div>
    <span className="text-[9px] font-black uppercase tracking-widest">{label}</span>
  </button>
);

export default App;
