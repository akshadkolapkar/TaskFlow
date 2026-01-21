
import React, { useState } from 'react';
import { User } from '../types';
import { LogIn, Lock, Mail, Github, ChevronRight, Zap } from 'lucide-react';

const AuthView: React.FC<{ onLogin: (u: User) => void }> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      onLogin({
        id: 'u1',
        name: 'Alex Rivera',
        email: email || 'alex@offbit.tech',
        role: 'Admin'
      });
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="h-screen bg-black text-slate-50 max-w-md mx-auto relative overflow-hidden flex flex-col items-center justify-center px-8">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-violet-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="w-full relative z-10 space-y-12">
        <div className="text-center space-y-4">
          <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-violet-600 rounded-[2.5rem] mx-auto shadow-2xl shadow-cyan-500/20 flex items-center justify-center transform rotate-6 hover:rotate-0 transition-transform duration-1000 active:scale-95 cursor-pointer">
            <Zap size={44} className="text-black" fill="currentColor" />
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-black font-geist tracking-tighter uppercase italic">TaskFlow</h1>
            <p className="text-[9px] text-cyan-500 font-black uppercase tracking-[0.4em] opacity-80">OffBit Quantum • Auth 5.0</p>
          </div>
        </div>

        <div className="glass-card rounded-[3.5rem] p-10 border-t-white/5 border-b-black/80 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-slate-600 ml-4">Registry Identity</label>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-cyan-500 transition-colors" size={16} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@offbit.io"
                  className="w-full bg-black/60 border border-white/5 rounded-[1.8rem] py-5 pl-14 pr-4 focus:outline-none focus:border-cyan-500/50 transition-all font-geist text-sm"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-slate-600 ml-4">Secure Key</label>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-violet-500 transition-colors" size={16} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-black/60 border border-white/5 rounded-[1.8rem] py-5 pl-14 pr-4 focus:outline-none focus:border-violet-500/50 transition-all font-geist text-sm"
                  required
                />
              </div>
            </div>

            <button 
              disabled={isLoading}
              className="w-full py-5 bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-[1.8rem] text-black font-black font-geist shadow-dimensional-cyan hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-3 border-black/30 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  <span className="uppercase tracking-[0.2em] text-[10px]">Initialize Access</span>
                  <ChevronRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-white/5">
             <button className="w-full flex items-center justify-center gap-3 py-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all">
               <Github size={18} className="text-slate-400" />
               <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Node Link (GitHub)</span>
             </button>
          </div>
        </div>

        <div className="text-center space-y-4">
           <p className="text-[9px] text-slate-700 font-black uppercase tracking-[0.3em]">
             Authorized Access Only
           </p>
           <div className="flex justify-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/40 animate-pulse" />
             <div className="w-1.5 h-1.5 rounded-full bg-violet-500/40 animate-pulse delay-75" />
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/40 animate-pulse delay-150" />
           </div>
        </div>
      </div>
    </div>
  );
};

export default AuthView;
