
import React, { useState } from 'react';
import { X, Check, AlertCircle, User, Type, AlignLeft, ChevronDown } from 'lucide-react';
import { TaskPriority } from '../types';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (task: { title: string; description: string; priority: TaskPriority; assigneeId: string }) => void;
}

const CreateTaskModal: React.FC<CreateTaskModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('Medium');
  const [assigneeId, setAssigneeId] = useState('u1');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-12 bg-black/80 backdrop-blur-md animate-in fade-in duration-500">
      <div className="w-full max-w-md glass-card rounded-[4rem] p-10 border border-white/10 modal-enter shadow-[0_0_100px_rgba(6,182,212,0.1)]">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="text-2xl font-black font-geist dark:text-white uppercase italic tracking-tighter">New Mission</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.4em] mt-1 opacity-80">Initialize node</p>
          </div>
          <button onClick={onClose} className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-all active:scale-90 border border-white/5">
            <X size={22} className="text-slate-400" />
          </button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onSubmit({ title, description, priority, assigneeId }); }} className="space-y-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 ml-4">Identifier</label>
            <div className="relative group">
              <Type className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" size={18} />
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Mission Objective"
                className="w-full bg-black border border-white/5 rounded-[1.8rem] py-5 pl-16 pr-6 focus:outline-none focus:border-cyan-500/50 transition-all font-geist text-sm text-white shadow-inner"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 ml-4">Directives</label>
            <div className="relative group">
              <AlignLeft className="absolute left-6 top-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" size={18} />
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detailed mission parameters..."
                rows={3}
                className="w-full bg-black border border-white/5 rounded-[1.8rem] py-5 pl-16 pr-6 focus:outline-none focus:border-cyan-500/50 transition-all font-geist text-sm text-white resize-none shadow-inner leading-relaxed"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 ml-4">Priority</label>
              <div className="relative">
                <select 
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as TaskPriority)}
                  className="w-full bg-black border border-white/5 rounded-[1.5rem] py-5 px-6 focus:outline-none focus:border-cyan-500/50 transition-all font-geist text-xs text-white appearance-none cursor-pointer shadow-inner uppercase tracking-widest font-black"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
                <ChevronDown size={14} className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 ml-4">Operator</label>
              <div className="relative">
                <select 
                  value={assigneeId}
                  onChange={(e) => setAssigneeId(e.target.value)}
                  className="w-full bg-black border border-white/5 rounded-[1.5rem] py-5 px-6 focus:outline-none focus:border-cyan-500/50 transition-all font-geist text-xs text-white appearance-none cursor-pointer shadow-inner uppercase tracking-widest font-black"
                >
                  <option value="u1">Alex Rivera</option>
                  <option value="u2">Sarah Connor</option>
                  <option value="u3">Marc Spector</option>
                </select>
                <ChevronDown size={14} className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-6 mt-4 bg-gradient-to-r from-cyan-500 via-cyan-400 to-cyan-500 rounded-[2rem] text-black font-black font-geist shadow-dimensional-cyan hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 uppercase tracking-[0.25em] text-[11px] group"
          >
            Engage Mission
            <Check size={20} className="group-hover:scale-125 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskModal;
