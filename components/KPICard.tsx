
import React from 'react';
import { LucideIcon, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface KPICardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  to: string;
}

const KPICard: React.FC<KPICardProps> = ({ title, value, icon: Icon, color, to }) => {
  const navigate = useNavigate();

  const themeMap: Record<string, { 
    primary: string, 
    bg: string, 
    border: string, 
    iconBg: string, 
    glow: string,
    textGradient: string 
  }> = {
    indigo: { 
      primary: 'text-indigo-600', 
      bg: 'bg-indigo-50/30', 
      border: 'group-hover:border-indigo-200',
      iconBg: 'bg-indigo-600',
      glow: 'shadow-indigo-100',
      textGradient: 'from-indigo-600 to-indigo-900'
    },
    emerald: { 
      primary: 'text-emerald-600', 
      bg: 'bg-emerald-50/30', 
      border: 'group-hover:border-emerald-200',
      iconBg: 'bg-emerald-600',
      glow: 'shadow-emerald-100',
      textGradient: 'from-emerald-600 to-emerald-900'
    },
    purple: { 
      primary: 'text-purple-600', 
      bg: 'bg-purple-50/30', 
      border: 'group-hover:border-purple-200',
      iconBg: 'bg-purple-600',
      glow: 'shadow-purple-100',
      textGradient: 'from-purple-600 to-purple-900'
    },
    amber: { 
      primary: 'text-amber-600', 
      bg: 'bg-amber-50/30', 
      border: 'group-hover:border-amber-200',
      iconBg: 'bg-amber-500',
      glow: 'shadow-amber-100',
      textGradient: 'from-amber-600 to-amber-900'
    },
    sky: { 
      primary: 'text-sky-600', 
      bg: 'bg-sky-50/30', 
      border: 'group-hover:border-sky-200',
      iconBg: 'bg-sky-500',
      glow: 'shadow-sky-100',
      textGradient: 'from-sky-600 to-sky-900'
    },
    orange: { 
      primary: 'text-orange-600', 
      bg: 'bg-orange-50/30', 
      border: 'group-hover:border-orange-200',
      iconBg: 'bg-orange-600',
      glow: 'shadow-orange-100',
      textGradient: 'from-orange-600 to-orange-900'
    },
    violet: { 
      primary: 'text-violet-600', 
      bg: 'bg-violet-50/30', 
      border: 'group-hover:border-violet-200',
      iconBg: 'bg-violet-600',
      glow: 'shadow-violet-100',
      textGradient: 'from-violet-600 to-violet-900'
    },
  };

  const style = themeMap[color] || themeMap.indigo;

  return (
    <button
      onClick={() => navigate(to)}
      className={`group relative p-6 sm:p-8 bg-white rounded-[2.5rem] border border-slate-100 ${style.border} shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] transition-all duration-500 text-left w-full overflow-hidden flex flex-col`}
    >
      {/* Background Aura */}
      <div className={`absolute -right-12 -top-12 w-48 h-48 rounded-full ${style.bg} blur-3xl group-hover:scale-150 transition-transform duration-1000`}></div>

      <div className="flex justify-between items-start mb-8 relative z-10">
        <div className="relative">
          <div className={`w-16 h-16 rounded-2xl ${style.iconBg} flex items-center justify-center text-white shadow-lg ${style.glow} group-hover:rotate-6 group-hover:scale-110 transition-all duration-500`}>
            <Icon size={28} strokeWidth={2.5} />
          </div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-sm">
            <div className={`w-2 h-2 rounded-full ${style.iconBg} animate-pulse`}></div>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <div className={`p-2 rounded-xl bg-slate-50 text-slate-300 group-hover:${style.primary} group-hover:bg-white group-hover:shadow-sm transition-all duration-300`}>
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>
      
      <div className="relative z-10 space-y-1">
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em]">{title}</p>
        <h3 className={`text-4xl font-black tracking-tight bg-gradient-to-br ${style.textGradient} bg-clip-text text-transparent group-hover:scale-105 origin-left transition-transform duration-500`}>
          {value}
        </h3>
      </div>
      
      <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between relative z-10 opacity-60 group-hover:opacity-100 transition-opacity">
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Temps réel</span>
        <div className="flex -space-x-2">
           {[1,2,3].map(i => (
             <div key={i} className="w-5 h-5 rounded-full border-2 border-white bg-slate-100"></div>
           ))}
        </div>
      </div>
    </button>
  );
};

export default KPICard;
