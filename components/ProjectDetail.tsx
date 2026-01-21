
import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { 
  Upload, FileText, CheckCircle2, Clock, Users, 
  ArrowUpRight, Share2, MoreVertical
} from 'lucide-react';

const ProjectDetail: React.FC<{ project: Project, onUpdate: () => void }> = ({ project }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploads, setUploads] = useState(['brand_guidelines.pdf', 'moodboard_v2.fig']);
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    // Smooth initial progression
    const timer = setTimeout(() => setAnimatedProgress(project.progress), 200);
    return () => clearTimeout(timer);
  }, [project.progress]);

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setUploads([...uploads, `asset_${Date.now().toString().slice(-4)}.png`]);
      setIsUploading(false);
    }, 1500);
  };

  return (
    <div className="py-4 space-y-10 page-transition pb-20 stagger-in">
      {/* Header section with rich context */}
      <section>
        <div className="flex justify-between items-start mb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-cyan-500/10 text-[8px] font-black text-cyan-600 dark:text-cyan-400 uppercase tracking-widest border border-cyan-500/20">Node v4.1</span>
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest italic">{project.createdAt.substring(0, 10)}</span>
            </div>
            <h2 className="text-4xl font-black font-geist text-slate-900 dark:text-white leading-[1.1] tracking-tighter uppercase italic">{project.title}</h2>
          </div>
          <div className="flex gap-2">
            <button className="p-3 rounded-2xl glass-card border-white/10 active:scale-90 transition-transform">
              <Share2 size={20} className="text-slate-500" />
            </button>
            <button className="p-3 rounded-2xl glass-card border-white/10 active:scale-90 transition-transform">
              <MoreVertical size={20} className="text-slate-500" />
            </button>
          </div>
        </div>
        <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed font-medium uppercase tracking-wide opacity-80">{project.description}</p>
      </section>

      {/* Responsive Progress Gauge Card */}
      <section className="glass-card p-10 rounded-[4rem] relative overflow-hidden flex flex-col items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-violet-500/5 -z-10" />
        <div className="relative z-10">
          <div className="relative w-48 h-48 flex items-center justify-center group">
             <div className="absolute inset-0 bg-cyan-400/5 blur-[50px] rounded-full group-hover:bg-cyan-400/10 transition-all duration-700" />
             <svg className="w-full h-full transform -rotate-90 filter drop-shadow-[0_0_15px_rgba(6,182,212,0.1)]">
               <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100 dark:text-white/5" />
               <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" 
                  strokeDasharray={552} strokeDashoffset={552 - (552 * animatedProgress / 100)}
                  className="text-cyan-500 progress-bar-fill" strokeLinecap="round" />
             </svg>
             <div className="absolute flex flex-col items-center">
                <span className="text-5xl font-black font-geist text-slate-900 dark:text-white italic tracking-tighter">{animatedProgress}%</span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">Synchronization</span>
             </div>
          </div>
        </div>
        <div className="mt-10 flex gap-6">
           <StatusBadge label="Tasks" value={project.taskCount} />
           <StatusBadge label="Efficiency" value="High" />
        </div>
      </section>

      {/* Grid of details */}
      <div className="grid grid-cols-2 gap-5">
        <DetailItem icon={<Clock size={18} className="text-cyan-500" />} label="Terminus" value="Jun 12, 2024" />
        <div className="glass-card p-5 rounded-[2rem] border-white/10 flex flex-col justify-between">
           <div className="flex items-center gap-3 mb-2">
             <Users size={18} className="text-violet-500" />
             <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Entities</span>
           </div>
           <div className="flex -space-x-2">
              {[1,2,3].map(i => <img key={i} src={`https://picsum.photos/seed/${i+10}/40/40`} className="w-7 h-7 rounded-full border-2 border-white dark:border-black" />)}
              <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-white/5 border-2 border-white dark:border-black flex items-center justify-center text-[8px] font-black text-slate-400">+5</div>
           </div>
        </div>
      </div>

      {/* Shared Nodes (Assets) */}
      <section className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Shared Payloads</h4>
            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{uploads.length} Files</span>
          </div>
          <button 
            onClick={handleUpload}
            disabled={isUploading}
            className="w-12 h-12 bg-cyan-500 rounded-2xl text-black flex items-center justify-center shadow-dimensional-cyan active:scale-90 transition-all hover:bg-cyan-400"
          >
            {isUploading ? <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <Upload size={22} />}
          </button>
        </div>
        
        <div className="space-y-4">
          {uploads.map((file, i) => (
            <div key={i} className="glass-card p-5 rounded-[2.2rem] flex items-center justify-between group cursor-pointer border-white/5 active:scale-[0.98] animate-in fade-in slide-in-from-bottom-2 duration-500" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-violet-500/10 flex items-center justify-center text-violet-600 dark:text-violet-400 border border-violet-500/10 group-hover:scale-110 transition-transform">
                  <FileText size={22} />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight leading-none">{file}</p>
                  <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest mt-1.5 opacity-60">Payload Index • {Math.floor(Math.random() * 5) + 1}MB</p>
                </div>
              </div>
              <div className="w-10 h-10 glass-card rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-cyan-500 transition-all border-white/10">
                <ArrowUpRight size={18} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const StatusBadge: React.FC<{ label: string, value: string | number }> = ({ label, value }) => (
  <div className="flex flex-col items-center">
    <span className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase italic leading-none">{value}</span>
    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1 opacity-70">{label}</span>
  </div>
);

const DetailItem: React.FC<{ icon: React.ReactNode, label: string, value: string }> = ({ icon, label, value }) => (
  <div className="glass-card p-5 rounded-[2rem] border-white/10 shadow-sm flex flex-col justify-between">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-1.5 rounded-lg bg-slate-50 dark:bg-white/5 border border-white/10">{icon}</div>
      <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500">{label}</span>
    </div>
    <p className="text-sm font-black text-slate-800 dark:text-white uppercase italic tracking-tighter leading-none">{value}</p>
  </div>
);

export default ProjectDetail;
