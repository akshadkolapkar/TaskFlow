
import React, { useState } from 'react';
import { Task, TaskStatus } from '../types';
import { MoreHorizontal, Paperclip, MessageSquare, AlertCircle, Calendar } from 'lucide-react';

interface KanbanBoardProps {
  tasks: Task[];
  onTasksChange: (tasks: Task[]) => void;
}

const COLUMNS: TaskStatus[] = ['Todo', 'In-Progress', 'Done'];

const KanbanBoard: React.FC<KanbanBoardProps> = ({ tasks, onTasksChange }) => {
  const [activeColumn, setActiveColumn] = useState<TaskStatus>('Todo');

  const moveTask = (taskId: string, newStatus: TaskStatus) => {
    if (window.navigator.vibrate) window.navigator.vibrate(50);
    onTasksChange(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
  };

  return (
    <div className="py-4 space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
      <div className="flex flex-col gap-6">
        <h2 className="text-3xl font-black font-geist tracking-tighter text-slate-900 dark:text-white uppercase italic leading-none">Task Stream</h2>
        <div className="flex gap-2 bg-slate-200/50 dark:bg-black/40 p-1.5 rounded-[1.8rem] border border-white/20 dark:border-white/5 shadow-inner">
          {COLUMNS.map(col => (
            <button 
              key={col}
              onClick={() => setActiveColumn(col)}
              className={`flex-1 text-[9px] font-black px-4 py-3 rounded-[1.2rem] transition-all uppercase tracking-widest ${activeColumn === col ? 'bg-cyan-500 text-black shadow-dimensional-cyan' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
            >
              {col}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {tasks
          .filter(t => t.status === activeColumn)
          .map(task => (
            <TaskCard key={task.id} task={task} onMove={(status) => moveTask(task.id, status)} />
          ))}
        
        {tasks.filter(t => t.status === activeColumn).length === 0 && (
          <div className="py-32 text-center glass-card rounded-[4rem] border-dashed border-slate-300 dark:border-white/10 flex flex-col items-center justify-center gap-4">
            <div className="p-4 bg-slate-100 dark:bg-white/5 rounded-full animate-pulse">
              <AlertCircle size={32} className="text-slate-400 dark:text-slate-600" />
            </div>
            <p className="text-slate-400 dark:text-slate-500 font-black font-geist text-[10px] uppercase tracking-[0.3em]">Queue Terminal Empty</p>
          </div>
        )}
      </div>
    </div>
  );
};

const TaskCard: React.FC<{ task: Task, onMove: (status: TaskStatus) => void }> = ({ task, onMove }) => {
  const [showOptions, setShowOptions] = useState(false);

  return (
    <div className="glass-card p-7 rounded-[3rem] group active:scale-[0.98] transition-all relative overflow-hidden">
      <div className="flex justify-between items-start mb-5">
        <span className={`text-[9px] font-black py-1.5 px-4 rounded-xl border uppercase tracking-[0.1em] ${
          task.priority === 'Urgent' ? 'bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400' :
          task.priority === 'High' ? 'bg-orange-500/10 border-orange-500/30 text-orange-600 dark:text-orange-400' :
          'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400'
        }`}>
          {task.priority}
        </span>
        <button onClick={() => setShowOptions(!showOptions)} className="p-2.5 text-slate-400 hover:text-slate-800 dark:hover:text-white transition-all glass-card rounded-[1.2rem] border-white/10 shadow-sm active:scale-90">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <h6 className="font-black font-geist mb-3 text-slate-900 dark:text-white text-xl leading-snug tracking-tight">{task.title}</h6>
      <p className="text-[12px] text-slate-600 dark:text-slate-400 mb-8 leading-relaxed line-clamp-3 opacity-90 font-medium">{task.description}</p>

      <div className="flex justify-between items-center pt-6 border-t border-slate-100 dark:border-white/5">
        <div className="flex items-center gap-3">
          <img src={`https://picsum.photos/seed/${task.assigneeId}/80/80`} className="w-9 h-9 rounded-2xl border-2 border-white dark:border-black object-cover shadow-lg ring-1 ring-slate-200 dark:ring-white/10" />
          <div className="flex flex-col">
            <span className="text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Assignee</span>
            <span className="text-[10px] font-bold text-slate-900 dark:text-slate-300 leading-none">Core Operator</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-slate-400 dark:text-slate-500">
          <div className="flex items-center gap-1.5 group/stat">
            <MessageSquare size={14} className="text-cyan-600 dark:text-cyan-500 opacity-40 group-hover/stat:opacity-100 transition-opacity" />
            <span className="text-[10px] font-black group-hover/stat:text-slate-900 dark:group-hover/stat:text-white">12</span>
          </div>
          <div className="flex items-center gap-1.5 group/stat">
            <Calendar size={14} className="text-violet-600 dark:text-violet-500 opacity-40 group-hover/stat:opacity-100 transition-opacity" />
            <span className="text-[10px] font-black group-hover/stat:text-slate-900 dark:group-hover/stat:text-white">Today</span>
          </div>
        </div>
      </div>

      {showOptions && (
        <div className="absolute inset-0 bg-slate-50/98 dark:bg-black/98 backdrop-blur-2xl z-20 flex flex-col items-center justify-center p-10 animate-in fade-in zoom-in duration-500">
          <p className="text-[10px] uppercase font-black text-slate-400 dark:text-slate-500 tracking-[0.4em] mb-8 opacity-70">Redirect Operation</p>
          <div className="grid grid-cols-1 w-full gap-4">
            {COLUMNS.filter(c => c !== task.status).map(c => (
              <button 
                key={c}
                onClick={() => { onMove(c); setShowOptions(false); }}
                className="w-full py-5 bg-white dark:bg-white/5 rounded-2xl text-[11px] font-black font-geist uppercase tracking-widest border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white hover:border-cyan-500 hover:bg-cyan-500/10 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all active:scale-[0.98] shadow-sm"
              >
                Transition to {c}
              </button>
            ))}
          </div>
          <button onClick={() => setShowOptions(false)} className="mt-10 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] hover:text-slate-900 dark:hover:text-white transition-all underline underline-offset-8 decoration-slate-300 dark:decoration-white/20">Cancel Deployment</button>
        </div>
      )}
    </div>
  );
};

export default KanbanBoard;
