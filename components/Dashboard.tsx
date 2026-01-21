
import React, { useEffect, useState } from 'react';
import { User, Project } from '../types';
import { 
  ChevronRight, Clock, Target, TrendingUp, Zap, Layers, 
  Briefcase, Cpu, ShieldCheck, ArrowUpRight, Activity,
  Globe, Command, Workflow
} from 'lucide-react';

const MOCK_PROJECTS: Project[] = [
  { id: 'p1', title: 'Neon Brand Identity', description: 'Visual redesign for Cyber-X agency.', status: 'active', progress: 88, taskCount: 24, createdAt: '2024-05-01' },
  { id: 'p2', title: 'Pulse Web App', description: 'Next-gen analytics dashboard with real-time sync.', status: 'active', progress: 42, taskCount: 18, createdAt: '2024-05-10' },
  { id: 'p3', title: 'Titan AI Integration', description: 'GPT-4 workflow automation for backend systems.', status: 'active', progress: 15, taskCount: 42, createdAt: '2024-05-15' },
  { id: 'p4', title: 'Lumina Mobile', description: 'Native app development for e-commerce client.', status: 'pending', progress: 0, taskCount: 55, createdAt: '2024-06-01' }
];

const Dashboard: React.FC<{ user: User, onProjectClick: (p: Project) => void }> = ({ user, onProjectClick }) => {
  const [globalProgress, setGlobalProgress] = useState(0);

  useEffect(() => {
    // Animate global progress on load
    const timer = setTimeout(() => setGlobalProgress(64), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-10 py-4 stagger-in">
      {/* Dynamic Header with Profile Quick Action */}
      <section className="flex items-center justify-between">
        <div className="animate-in fade-in slide-in-from-left-4 duration-700">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
            <h2 className="text-[10px] font-black font-geist text-slate-500 dark:text-slate-500 uppercase tracking-[0.4em]">System Active</h2>
          </div>
          <h3 className="text-4xl font-black font-geist tracking-tighter text-slate-900 dark:text-white uppercase italic leading-none">
            {user.name.split(' ')[0]}
          </h3>
        </div>
        <div className="flex gap-2">
          <button className="w-11 h-11 rounded-2xl glass-card flex items-center justify-center border-white/10 active:scale-90 transition-transform">
            <Cpu size={20} className="text-cyan-500" />
          </button>
          <button className="w-11 h-11 rounded-2xl glass-card flex items-center justify-center border-white/10 active:scale-90 transition-transform">
            <ShieldCheck size={20} className="text-violet-500" />
          </button>
        </div>
      </section>

      {/* Animated Global Task Progression Card */}
      <section className="glass-card p-7 rounded-[3rem] border-cyan-500/10 dark:bg-black/40 shadow-xl overflow-hidden relative group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl -z-10 group-hover:bg-cyan-500/10 transition-colors" />
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
              <Workflow size={20} className="text-cyan-500" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Global Workflow</p>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase">Quarterly Target</h4>
            </div>
          </div>
          <span className="text-xl font-black font-geist text-cyan-500 italic">{globalProgress}%</span>
        </div>
        <div className="relative h-2 bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-violet-500 progress-bar-fill rounded-full shadow-[0_0_10px_rgba(6,182,212,0.4)]"
            style={{ width: `${globalProgress}%` }}
          />
        </div>
      </section>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-2 gap-5">
        <StatCard icon={<Zap size={22} className="text-cyan-500" />} label="In Flight" value="14" color="cyan" trend="+12%" />
        <StatCard icon={<Globe size={22} className="text-violet-500" />} label="Deployed" value="32" color="violet" trend="+4%" />
      </div>

      <section>
        <div className="flex items-center justify-between mb-8 px-2">
          <div className="flex items-center gap-2">
            <Command size={14} className="text-slate-400" />
            <h4 className="font-black uppercase tracking-[0.3em] text-[10px] text-slate-500 dark:text-slate-500">Project Nodes</h4>
          </div>
          <button className="text-cyan-600 dark:text-cyan-400 text-[10px] font-black uppercase tracking-widest hover:translate-x-1 transition-transform">View All</button>
        </div>
        
        <div className="space-y-6">
          {MOCK_PROJECTS.map((project, idx) => (
            <div key={project.id} onClick={() => onProjectClick(project)} className="animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${idx * 150}ms` }}>
              <ProjectCard project={project} index={idx} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode, label: string, value: string, color: 'cyan' | 'violet', trend?: string }> = ({ icon, label, value, color, trend }) => (
  <div className={`glass-card p-6 rounded-[2.8rem] flex flex-col gap-5 border border-white/10 group active:scale-95 transition-transform`}>
    <div className="flex justify-between items-start">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${color === 'cyan' ? 'bg-cyan-500/10' : 'bg-violet-500/10'} border border-white/5 shadow-inner group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      {trend && <span className="text-[10px] font-black text-emerald-500 dark:text-emerald-400 tracking-tighter">{trend}</span>}
    </div>
    <div>
      <p className="text-[9px] font-black tracking-[0.3em] text-slate-500 dark:text-slate-400 uppercase">{label}</p>
      <p className="text-3xl font-black font-geist text-slate-900 dark:text-white uppercase italic tracking-tighter leading-none mt-1">{value}</p>
    </div>
  </div>
);

const ProjectCard: React.FC<{ project: Project, index: number }> = ({ project, index }) => (
  <div className="glass-card p-7 rounded-[3.5rem] group cursor-pointer active:scale-[0.98] relative">
    <div className="flex justify-between items-center mb-6">
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${index % 2 === 0 ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400' : 'bg-violet-500/10 text-violet-600 dark:text-violet-400'} border border-white/10`}>
          <Activity size={18} />
        </div>
        <div className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-[0.15em] border ${
          project.status === 'active' ? 'bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 border-emerald-500/10' : 'bg-amber-500/5 text-amber-600 dark:text-amber-400 border-amber-500/10'
        }`}>
          {project.status}
        </div>
      </div>
      <div className="flex -space-x-2">
         {[1, 2, 3].map(i => (
           <div key={i} className="w-7 h-7 rounded-full border-2 border-white dark:border-black bg-slate-200 dark:bg-slate-800 shadow-lg ring-1 ring-white/10" />
         ))}
      </div>
    </div>
    
    <div className="flex justify-between items-start gap-4">
      <div className="flex-1">
        <h5 className="text-2xl font-black font-geist text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-all duration-300 uppercase italic tracking-tighter leading-none">{project.title}</h5>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-3 mb-8 leading-relaxed line-clamp-2 uppercase tracking-wide opacity-80">{project.description}</p>
      </div>
      <div className="p-2 rounded-xl glass-card opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowUpRight size={20} className="text-cyan-500" />
      </div>
    </div>
    
    <div className="flex items-center gap-6 pt-2">
      <div className="flex-1 h-1.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden border border-white/5 p-[1px]">
        <div 
          className="h-full bg-gradient-to-r from-cyan-500 to-violet-500 progress-bar-fill rounded-full"
          style={{ width: `${project.progress}%` }}
        />
      </div>
      <span className="text-[11px] font-black font-geist text-cyan-500 tracking-tighter">{project.progress}%</span>
    </div>
  </div>
);

export default Dashboard;
