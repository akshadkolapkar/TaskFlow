
import React from 'react';
import { User } from '../types';
import { LogOut, Shield, Bell, CreditCard, ChevronRight, Share2, Star, Settings } from 'lucide-react';

const ProfileDashboard: React.FC<{ user: User, onLogout: () => void }> = ({ user, onLogout }) => {
  return (
    <div className="py-6 space-y-10 page-transition">
      <div className="text-center relative">
        <div className="absolute inset-0 bg-cyan-500/10 blur-[60px] rounded-full -z-10" />
        <div className="w-28 h-28 mx-auto mb-6 p-1.5 bg-gradient-to-tr from-cyan-500 via-cyan-400 to-violet-600 rounded-[2.5rem] shadow-dimensional-cyan transform hover:rotate-3 transition-transform duration-700 active:scale-95">
          <img 
            src={`https://picsum.photos/seed/${user.id}/300/300`} 
            className="w-full h-full rounded-[2.2rem] border-4 border-white dark:border-black object-cover shadow-2xl"
            alt="User"
          />
        </div>
        <h2 className="text-3xl font-black font-geist text-slate-900 dark:text-white tracking-tighter uppercase italic">{user.name}</h2>
        <p className="text-[10px] text-cyan-600 dark:text-cyan-400 font-black uppercase tracking-[0.3em] mt-2 opacity-80">{user.role} • Command Center</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <ProfileStat label="Uptime" value="124h" color="cyan" />
        <ProfileStat label="Nodes" value="89" color="violet" />
        <ProfileStat label="Rank" value="S-1" color="cyan" />
      </div>

      <div className="glass-card rounded-[3.5rem] overflow-hidden border border-white/10">
        <MenuItem icon={<Shield className="text-cyan-600 dark:text-cyan-400" />} label="Identity Core" />
        <MenuItem icon={<Bell className="text-violet-600 dark:text-violet-400" />} label="Signals" />
        <MenuItem icon={<CreditCard className="text-emerald-600 dark:text-emerald-400" />} label="Billing Data" />
        <MenuItem icon={<Settings className="text-slate-500" />} label="System Config" />
        <MenuItem icon={<Share2 className="text-blue-500 dark:text-blue-400" />} label="Node Linkages" />
        
        <button 
          onClick={onLogout}
          className="w-full px-8 py-6 flex items-center justify-between text-red-600 dark:text-red-400 hover:bg-red-500/5 transition-all group active:bg-red-500/10"
        >
          <div className="flex items-center gap-5">
            <div className="w-11 h-11 rounded-2xl bg-red-500/10 flex items-center justify-center border border-red-500/20 shadow-inner">
              <LogOut size={22} />
            </div>
            <span className="font-black text-xs uppercase tracking-[0.2em] group-hover:translate-x-1 transition-transform">Terminate Session</span>
          </div>
          <ChevronRight size={18} className="opacity-40 group-hover:translate-x-1 transition-all" />
        </button>
      </div>

      <div className="p-8 glass-card rounded-[3rem] border border-cyan-500/10 bg-cyan-500/5 dark:bg-cyan-500/5 text-center relative overflow-hidden group">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-400/10 blur-3xl group-hover:bg-cyan-400/20 transition-all" />
        <p className="text-[10px] font-black text-cyan-600 dark:text-cyan-400 uppercase tracking-[0.4em] mb-2">Interface Premium v5.2</p>
        <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium leading-relaxed uppercase tracking-wide">Workspace optimized with Neural Flow synchronization.</p>
      </div>
    </div>
  );
};

const ProfileStat: React.FC<{ label: string, value: string, color: 'cyan' | 'violet' }> = ({ label, value, color }) => (
  <div className="glass-card p-5 rounded-[2rem] text-center border border-white/10 shadow-sm">
    <p className={`text-2xl font-black italic tracking-tighter ${color === 'cyan' ? 'text-cyan-600 dark:text-cyan-400' : 'text-violet-600 dark:text-violet-400'}`}>{value}</p>
    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1 opacity-70">{label}</p>
  </div>
);

const MenuItem: React.FC<{ icon: React.ReactNode, label: string }> = ({ icon, label }) => (
  <button className="w-full px-8 py-5 flex items-center justify-between border-b border-white/10 last:border-0 hover:bg-slate-200/50 dark:hover:bg-white/5 transition-all group active:bg-slate-200 dark:active:bg-white/10">
    <div className="flex items-center gap-5">
      <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center border border-white/10 dark:border-white/5 shadow-inner group-hover:border-slate-300 dark:group-hover:border-white/10 transition-colors">
        {icon}
      </div>
      <span className="font-black text-xs text-slate-800 dark:text-slate-300 uppercase tracking-widest group-hover:text-cyan-600 dark:group-hover:text-white transition-colors">{label}</span>
    </div>
    <ChevronRight size={18} className="text-slate-400 dark:text-slate-600 group-hover:translate-x-1 group-hover:text-slate-400 transition-all" />
  </button>
);

export default ProfileDashboard;
