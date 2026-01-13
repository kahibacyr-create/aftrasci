
import React, { useState } from 'react';
import { User, CommissionStatus } from '../types';
import { useStore, store } from '../services/store';
import { HandCoins, Wallet, Filter, CheckCircle, Clock, Calendar, ShoppingBag, ArrowUpRight, TrendingUp, Search, ListFilter } from 'lucide-react';

export default function CommissionsPage({ user }: { user: User }) {
  const { commissions, sales, users } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | CommissionStatus>('all');

  const getMyComms = () => {
    if (user.role === 'agent') return commissions.filter(c => c.agentId === user.uid);
    return commissions;
  };

  const getSaleData = (saleId: string) => {
    return sales.find(s => s.id === saleId);
  };

  const getAgentName = (agentId: string) => {
    const agent = users.find(u => u.uid === agentId);
    return agent ? `${agent.firstName} ${agent.lastName}` : 'Agent inconnu';
  };

  const filteredComms = getMyComms().filter(c => {
    const sale = getSaleData(c.saleId);
    const agentName = getAgentName(c.agentId);
    const search = searchTerm.toLowerCase();
    
    const matchesSearch = (
      (sale?.clientName || '').toLowerCase().includes(search) ||
      agentName.toLowerCase().includes(search)
    );

    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const pendingTotal = commissions.filter(c => c.status === 'en_attente').reduce((acc, c) => acc + c.amount, 0);

  return (
    <div className="space-y-8 fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl"><HandCoins size={24} /></div>
            {user.role === 'agent' ? 'Mes Commissions' : 'Registre Paiements'}
          </h2>
          <p className="text-slate-500 font-medium ml-14">Rétributions calculées sur la base de 15% du bénéfice.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
          <div className="relative group w-full sm:w-80">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-amber-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Chercher client ou agent..." 
              className="pl-14 pr-6 py-4 rounded-3xl border border-slate-100 w-full outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-indigo-500 transition-all bg-white font-bold shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {user.role === 'admin' && (
             <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 px-8 py-4 rounded-[2rem] shadow-xl shadow-emerald-200 text-white relative overflow-hidden group w-full sm:w-auto">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-700"><TrendingUp size={60} /></div>
               <p className="text-[10px] font-black text-emerald-100 uppercase tracking-[0.2em] mb-1 relative z-10">Total à Régler</p>
               <p className="text-2xl font-black relative z-10 tracking-tight">{pendingTotal.toLocaleString('fr-FR')} <span className="text-xs opacity-70">XOF</span></p>
             </div>
          )}
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 bg-white p-2 rounded-[2rem] shadow-sm border border-slate-100 w-fit">
        <button 
          onClick={() => setStatusFilter('all')}
          className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${statusFilter === 'all' ? 'bg-slate-900 text-white shadow-lg shadow-slate-200' : 'text-slate-400 hover:bg-slate-50'}`}
        >
          Toutes
        </button>
        <button 
          onClick={() => setStatusFilter('en_attente')}
          className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${statusFilter === 'en_attente' ? 'bg-amber-500 text-white shadow-lg shadow-amber-100' : 'text-amber-600 bg-amber-50 hover:bg-amber-100'}`}
        >
          <Clock size={14} /> En Attente
        </button>
        <button 
          onClick={() => setStatusFilter('payée')}
          className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${statusFilter === 'payée' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' : 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100'}`}
        >
          <CheckCircle size={14} /> Payées
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredComms.map(c => {
          const sale = getSaleData(c.saleId);
          return (
            <div key={c.id} className="group bg-white p-8 rounded-[3rem] border border-slate-50 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 relative flex flex-col overflow-hidden">
              <div className="flex justify-between items-start mb-10">
                <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-[1.2rem] flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500">
                  <HandCoins size={28} strokeWidth={2.5} />
                </div>
                <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] shadow-sm ${
                  c.status === 'payée' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                }`}>
                  {c.status === 'payée' ? <CheckCircle size={10} /> : <Clock size={10} />}
                  {c.status === 'payée' ? 'Réglée' : 'En Attente'}
                </div>
              </div>

              <div className="mb-8 space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Montant Rétribution</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-slate-900 tracking-tight leading-none group-hover:text-amber-600 transition-colors">{c.amount.toLocaleString('fr-FR')}</span>
                  <span className="text-base font-black text-amber-500">FCFA</span>
                </div>
              </div>

              <div className="space-y-4 bg-slate-50/50 p-6 rounded-[2.5rem] mb-10 border border-slate-50">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2"><ShoppingBag size={14}/> Client</span>
                  <span className="font-black text-slate-800">{sale?.clientName || 'N/A'}</span>
                </div>
                {user.role !== 'agent' && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2"><Search size={14}/> Agent</span>
                    <span className="font-black text-indigo-600">{getAgentName(c.agentId)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2"><Calendar size={14}/> Date</span>
                  <span className="font-black text-slate-800">{new Date(c.date).toLocaleDateString()}</span>
                </div>
              </div>

              {user.role === 'admin' && (
                <button 
                  onClick={() => store.toggleCommissionStatus(c.id)}
                  className={`w-full py-5 rounded-[1.5rem] text-sm font-black transition-all shadow-xl active:scale-95 ${
                    c.status === 'en_attente' 
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100' 
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {c.status === 'en_attente' ? 'Effectuer le règlement' : 'Remettre en attente'}
                </button>
              )}
              
              {user.role !== 'admin' && (
                 <div className="text-center pt-2 mt-auto">
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">ID TRANS: {c.saleId.substr(-6).toUpperCase()}</p>
                 </div>
              )}
            </div>
          );
        })}
        {filteredComms.length === 0 && (
          <div className="col-span-full py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 mx-auto mb-6"><ListFilter size={40} /></div>
            <p className="text-slate-400 font-bold text-xl">Aucune commission trouvée pour ce filtre.</p>
            <button 
              onClick={() => { setStatusFilter('all'); setSearchTerm(''); }}
              className="mt-4 text-indigo-600 font-black text-xs uppercase tracking-widest hover:underline"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
