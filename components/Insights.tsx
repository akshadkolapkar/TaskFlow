
import React, { useState, useEffect } from 'react';
import { 
  BarChart3, TrendingUp, Activity, Target, Zap, 
  Users, Clock, MousePointer2, ChevronDown, Sparkles
} from 'lucide-react';

const Insights: React.FC = () => {
  const [selectedStat, setSelectedStat] = useState<string | null>(null);
  const [chartData, setChartData] = useState([0, 0, 0, 0, 0, 0, 0]);

  useEffect(() => {
    // Animate chart bars on mount
    const timer = setTimeout(() => setChartData([40, 65, 38, 92, 55, 78, 88]), 400);
    return () => clearTimeout(timer);
  }, []);

  const toggleStat = (id: string) => {
    if (selectedStat === id) setSelectedStat(null);
    else setSelectedStat(id);
  };

  return (
    <div className="py-6 space-y-10 page-transition stagger-in pb-32">
      <section>
        <div className="flex items-center gap-3 mb-2">
          <Sparkles size={18} className="text-violet-500" />
          <h2 className="text-3xl font-black font-geist text-slate-900 dark:text-white tracking-tighter uppercase italic leading-none">Global Metrics</h2>
        </div>
        <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.4em] opacity-80">Telemetry Synchronized</p>
      </section>

      {/* Main Interactive Chart */}
      <section className="glass-card p-8 rounded-[3.5rem] space-y-8 border-white/10 dark:bg-black/20">
        <div className="flex justify-between items-center mb-2 px-2">
           <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Network Throughput</p>
           <div className="flex gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
              <span className="w-2 h-2 rounded-full bg-violet-500/30"></span>
           </div>
        </div>
        <div className="flex items-end gap-3 h-48 px-1">
          {chartData.map((h, i) => (
            <div key={i} className="flex-1 bg-slate-100 dark:bg-white/5 rounded-[1rem] relative group border border-white/5 overflow-hidden">
              <div 
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-cyan-600 via-cyan-400 to-violet-500 progress-bar-fill rounded-t-[1rem] shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                style={{ height: `${h}%` }}
              />
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all bg-slate-900 text-white text-[10px] font-black px-3 py-2 rounded-2xl shadow-2xl z-10 scale-90 group-hover:scale-100 whitespace-nowrap">
                {h} GB / s
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2 opacity-60">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <span key={d}>{d.substring(0, 2)}</span>)}
        </div>
      </section>

      {/* Expanded Stat Cards */}
      <div className="space-y-4">
        <ExpandableMetric 
          id="velocity"
          icon={<TrendingUp size={22} className="text-emerald-500" />} 
          label="Team Velocity" 
          value="+28.4%" 
          isExpanded={selectedStat === 'velocity'}
          onClick={() => toggleStat('velocity')}
          detailContent={
            <div className="pt-6 space-y-4">
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-emerald-500/50 rounded-full" />
              </div>
              <div className="flex justify-between text-[10px] font-black uppercase text-slate-500">
                <span>Peak Performance</span>
                <span className="text-emerald-500">Optimum</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed uppercase">The agency has increased task resolution speed by 12% since last node update.</p>
            </div>
          }
        />

        <ExpandableMetric 
          id="uptime"
          icon={<Activity size={22} className="text-cyan-500" />} 
          label="System Uptime" 
          value="99.998%" 
          isExpanded={selectedStat === 'uptime'}
          onClick={() => toggleStat('uptime')}
          detailContent={
            <div className="pt-6 grid grid-cols-2 gap-4">
               <div className="p-4 glass-card rounded-2xl text-center">
                 <p className="text-xs font-black text-cyan-500 uppercase">Latency</p>
                 <p className="text-lg font-black dark:text-white">12ms</p>
               </div>
               <div className="p-4 glass-card rounded-2xl text-center">
                 <p className="text-xs font-black text-cyan-500 uppercase">Jitter</p>
                 <p className="text-lg font-black dark:text-white">2ms</p>
               </div>
            </div>
          }
        />

        <ExpandableMetric 
          id="nodes"
          icon={<Users size={22} className="text-violet-500" />} 
          label="Active Nodes" 
          value="156" 
          isExpanded={selectedStat === 'nodes'}
          onClick={() => toggleStat('nodes')}
          detailContent={
            <div className="pt-6 flex flex-wrap gap-2">
              {[1,2,3,4,5].map(i => (
                <div key={i} className="w-10 h-10 rounded-xl glass-card border-white/10 flex items-center justify-center">
                   <img src={`https://picsum.photos/seed/${i + 20}/40/40`} className="w-full h-full rounded-xl object-cover" />
                </div>
              ))}
              <div className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-[10px] font-black text-slate-500 border border-dashed border-white/20">
                +151
              </div>
            </div>
          }
        />
      </div>

      {/* Quarterly Goal Footer Stat */}
      <section className="glass-card p-8 rounded-[3.5rem] border-l-[6px] border-l-cyan-500 relative overflow-hidden group active:scale-95 transition-transform">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-[50px] -z-10 group-hover:bg-cyan-500/10 transition-all" />
        <div className="flex items-center gap-5 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-500 border border-white/5 shadow-inner">
            <Target size={28} />
          </div>
          <div>
            <h5 className="font-black text-sm text-slate-900 dark:text-white uppercase tracking-[0.15em] italic">Quarterly Node</h5>
            <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wide mt-0.5">Peak efficiency threshold reached</p>
          </div>
        </div>
        <div className="w-full h-2.5 bg-slate-100 dark:bg-black/60 rounded-full overflow-hidden border border-white/10 p-[2px]">
          <div className="h-full bg-gradient-to-r from-cyan-600 via-cyan-400 to-violet-500 w-[84%] rounded-full shadow-[0_0_10px_rgba(6,182,212,0.4)] transition-all duration-1000 ease-out" />
        </div>
        <div className="flex justify-between mt-4 px-1">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Baseline</span>
          <span className="text-[10px] font-black text-cyan-500 uppercase tracking-widest">84% Capacity</span>
        </div>
      </section>
    </div>
  );
};

const ExpandableMetric: React.FC<{ 
  id: string, 
  icon: React.ReactNode, 
  label: string, 
  value: string, 
  isExpanded: boolean, 
  onClick: () => void,
  detailContent: React.ReactNode
}> = ({ icon, label, value, isExpanded, onClick, detailContent }) => (
  <div 
    onClick={onClick}
    className={`glass-card rounded-[2.5rem] p-7 cursor-pointer transition-all duration-500 ${isExpanded ? 'bg-white/5 dark:bg-white/5 border-cyan-500/20' : 'hover:border-white/20'}`}
  >
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-5">
        <div className="p-3 bg-slate-100 dark:bg-white/5 rounded-2xl border border-white/10">
          {icon}
        </div>
        <div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">{label}</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter mt-1">{value}</p>
        </div>
      </div>
      <div className={`transition-transform duration-500 ${isExpanded ? 'rotate-180' : ''}`}>
        <ChevronDown size={20} className="text-slate-400" />
      </div>
    </div>
    <div className={`overflow-hidden transition-all duration-500 ${isExpanded ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
      {detailContent}
    </div>
  </div>
);

export default Insights;
