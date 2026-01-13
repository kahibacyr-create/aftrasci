
import React, { useState } from 'react';
import { User } from '../types';
import { useStore } from '../services/store';
import { ShoppingBag, Search, Clock, CheckCircle2, XCircle, TrendingUp, BadgeDollarSign } from 'lucide-react';

export default function SalesPage({ user }: { user: User }) {
  const { sales } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const getMySales = () => {
    let list = sales;
    if (user.role === 'agent') list = sales.filter(s => s.agentId === user.uid);
    return list;
  };

  const filteredSales = getMySales().filter(s => 
    s.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.agentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl"><ShoppingBag size={24} /></div>
            {user.role === 'agent' ? 'Mes Ventes' : 'Historique Global'}
          </h2>
          <p className="text-slate-500 font-medium ml-14">Journal des transactions et statuts de validation.</p>
        </div>
        
        <div className="relative group w-full sm:w-96">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Rechercher client ou agent..." 
            className="pl-14 pr-6 py-4 rounded-3xl border border-slate-100 w-full outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all bg-white font-bold shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredSales.map(s => (
          <div key={s.id} className="group bg-white p-8 rounded-[3rem] border border-slate-50 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)] transition-all duration-500 relative overflow-hidden flex flex-col">
            {/* Soft status background bar */}
            <div className={`absolute top-0 right-0 left-0 h-1.5 ${
              s.status === 'validated' ? 'bg-emerald-400' : s.status === 'rejected' ? 'bg-red-400' : 'bg-amber-400'
            }`}></div>
            
            <div className="flex justify-between items-start mb-8">
              <div className="space-y-1">
                <h3 className="font-black text-xl text-slate-900 group-hover:text-purple-600 transition-colors">{s.clientName}</h3>
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
                  <Clock size={12} /> {new Date(s.date).toLocaleDateString()}
                </div>
              </div>
              <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] shadow-sm ${
                s.status === 'validated' ? 'bg-emerald-50 text-emerald-600' : s.status === 'rejected' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'
              }`}>
                {s.status === 'validated' ? 'Payée' : s.status === 'rejected' ? 'Refusée' : 'En Attente'}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-50/50 p-5 rounded-[2rem] border border-slate-50">
                <p className="text-slate-400 uppercase text-[9px] font-black tracking-[0.2em] mb-2">CA Brut</p>
                <p className="font-black text-slate-900 text-lg leading-none">{s.CA.toLocaleString('fr-FR')}<span className="text-[10px] ml-1 opacity-50">XOF</span></p>
              </div>
              <div className="bg-slate-50/50 p-5 rounded-[2rem] border border-slate-50">
                <p className="text-slate-400 uppercase text-[9px] font-black tracking-[0.2em] mb-2">Marge</p>
                <p className="font-black text-slate-900 text-lg leading-none">{s.MR.toLocaleString('fr-FR')}<span className="text-[10px] ml-1 opacity-50">XOF</span></p>
              </div>
              <div className="col-span-2 bg-gradient-to-br from-emerald-50/50 to-emerald-100/30 p-6 rounded-[2.5rem] border border-emerald-100/50">
                <p className="text-emerald-700/60 uppercase text-[9px] font-black tracking-[0.2em] mb-2 flex items-center gap-2">
                  <TrendingUp size={12} /> Bénéfice Réalisé
                </p>
                <p className="font-black text-emerald-600 text-2xl leading-none">{s.benefit.toLocaleString('fr-FR')}<span className="text-xs ml-1 opacity-60">XOF</span></p>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="w-9 h-9 rounded-2xl bg-slate-100 flex items-center justify-center text-[11px] font-black text-slate-500 shadow-inner group-hover:bg-purple-100 group-hover:text-purple-600 transition-all">
                   {s.agentName.charAt(0)}
                 </div>
                 <p className="text-xs text-slate-500 font-bold tracking-tight">Agent: {s.agentName}</p>
              </div>
              <div className="flex flex-col items-end">
                <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Ma Commission</p>
                <p className="text-indigo-600 font-black text-lg">{s.commission.toLocaleString('fr-FR')}<span className="text-[10px] ml-0.5">XOF</span></p>
              </div>
            </div>
          </div>
        ))}
        {filteredSales.length === 0 && (
          <div className="col-span-full py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
            <ShoppingBag className="mx-auto text-slate-100 mb-6" size={80} />
            <p className="text-slate-400 font-bold text-xl">Aucune transaction ne correspond à votre recherche.</p>
          </div>
        )}
      </div>
    </div>
  );
}
