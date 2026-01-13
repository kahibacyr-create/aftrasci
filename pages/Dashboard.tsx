
import React from 'react';
import { User } from '../types';
import { useStore } from '../services/store';
import KPICard from '../components/KPICard';
import { Users, UserCheck, TrendingUp, Wallet, Clock, UserPlus, ShoppingBag, HandCoins, BadgeDollarSign, ClipboardCheck, Sparkles, BarChart3, ShieldCheck, Zap } from 'lucide-react';

export default function Dashboard({ user }: { user: User }) {
  const { prospects, clients, sales, commissions, users, geminiInsight } = useStore();

  const getKPIs = () => {
    if (user.role === 'agent') {
      const myProspects = prospects.filter(p => p.agentId === user.uid);
      const myClients = clients.filter(c => c.agentId === user.uid);
      const mySales = sales.filter(s => s.agentId === user.uid);
      const pendingComms = commissions.filter(c => c.agentId === user.uid && c.status === 'en_attente');
      const paidComms = commissions.filter(c => c.agentId === user.uid && c.status === 'payée');

      return [
        { title: 'Pipeline Prospects', value: myProspects.length, icon: Clock, color: 'indigo', to: '/prospects' },
        { title: 'Clients Confirmés', value: myClients.length, icon: UserCheck, color: 'emerald', to: '/clients' },
        { title: 'Ventes du Mois', value: mySales.length, icon: ShoppingBag, color: 'purple', to: '/sales' },
        { title: 'Revenus en attente', value: `${pendingComms.reduce((acc, c) => acc + c.amount, 0).toLocaleString('fr-FR')} XOF`, icon: HandCoins, color: 'amber', to: '/commissions' },
        { title: 'Commissions Payées', value: `${paidComms.reduce((acc, c) => acc + c.amount, 0).toLocaleString('fr-FR')} XOF`, icon: Wallet, color: 'emerald', to: '/commissions' },
        { title: 'Base Lead Global', value: prospects.length, icon: Users, color: 'sky', to: '/prospects' },
      ];
    }

    if (user.role === 'admin') {
      const pendingSales = sales.filter(s => s.status === 'pending');
      const totalBenefit = sales.filter(s => s.status === 'validated').reduce((acc, s) => acc + s.benefit, 0);
      const activeAgents = users.filter(u => u.role === 'agent' && u.status === 'actif');

      return [
        { title: 'Total Clients', value: clients.length, icon: Users, color: 'indigo', to: '/clients' },
        { title: 'Ventes à valider', value: pendingSales.length, icon: ClipboardCheck, color: 'violet', to: '/validation' },
        { title: 'Bénéfice Net Total', value: `${totalBenefit.toLocaleString('fr-FR')} XOF`, icon: TrendingUp, color: 'emerald', to: '/sales' },
        { title: 'Encours Commissions', value: `${commissions.filter(c => c.status === 'en_attente').reduce((acc, c) => acc + c.amount, 0).toLocaleString('fr-FR')} XOF`, icon: HandCoins, color: 'amber', to: '/commissions' },
        { title: 'Paiements Effectués', value: `${commissions.filter(c => c.status === 'payée').reduce((acc, c) => acc + c.amount, 0).toLocaleString('fr-FR')} XOF`, icon: Wallet, color: 'emerald', to: '/commissions' },
        { title: 'Réseau Agents', value: activeAgents.length, icon: UserPlus, color: 'orange', to: '/agents' },
      ];
    }

    // Vue Superviseur : Statistiques Globales Uniquement
    const totalValidatedSales = sales.filter(s => s.status === 'validated');
    const totalGlobalBenefit = totalValidatedSales.reduce((acc, s) => acc + s.benefit, 0);
    const totalCommissions = commissions.reduce((acc, c) => acc + c.amount, 0);

    return [
      { title: 'Effectif Agents', value: users.filter(u => u.role === 'agent').length, icon: UserPlus, color: 'sky', to: '/agents' },
      { title: 'Total Clients Entreprise', value: clients.length, icon: Users, color: 'indigo', to: '/clients' },
      { title: 'Pipe Prospects Global', value: prospects.length, icon: Clock, color: 'orange', to: '/prospects' },
      { title: 'Volume Ventes Validées', value: totalValidatedSales.length, icon: ShoppingBag, color: 'purple', to: '/sales' },
      { title: 'Bénéfice Global Brut', value: `${totalGlobalBenefit.toLocaleString('fr-FR')} XOF`, icon: TrendingUp, color: 'emerald', to: '/sales' },
      { title: 'Enveloppe Commissions', value: `${totalCommissions.toLocaleString('fr-FR')} XOF`, icon: HandCoins, color: 'amber', to: '/commissions' },
    ];
  };

  return (
    <div className="space-y-12 fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-2">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Bonjour, <span className="shimmer-text">{user.firstName}</span> <span className="animate-wave">👋</span>
          </h2>
          <p className="text-slate-500 font-medium text-lg tracking-wide opacity-80 flex items-center gap-2">
            {user.role === 'superviseur' 
              ? "Tableau de Pilotage Stratégique" 
              : "Tableau de performance commerciale"}
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span> 
            <span className="text-orange-600 font-bold uppercase text-xs tracking-[0.2em]">
              {user.role === 'superviseur' ? 'Aftras Supervision' : 'Aftras Agent V2'}
            </span>
          </p>
        </div>
        
        <div className="px-8 py-4 bg-white text-orange-700 rounded-[2rem] text-sm font-black uppercase tracking-widest border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] flex items-center gap-4 group hover:shadow-orange-100/50 transition-all duration-500">
          <div className={`w-3 h-3 ${user.role === 'superviseur' ? 'bg-amber-500' : 'bg-orange-600'} rounded-full animate-pulse shadow-[0_0_15px_rgba(249,115,22,0.5)]`}></div>
          {user.role === 'superviseur' ? (
            <span className="flex items-center gap-2">Mode Consultation <ShieldCheck size={16} /></span>
          ) : (
            <>Commissions: 15% <span className="text-slate-200">|</span> <span className="text-slate-400 group-hover:text-orange-600 transition-colors uppercase text-[10px]">Taux Fixe</span></>
          )}
        </div>
      </div>

      {/* Gemini AI Insight Section - Role-based strategic advice */}
      {geminiInsight && (
        <div className="bg-gradient-to-r from-indigo-600 to-violet-700 p-8 rounded-[2.5rem] shadow-xl text-white flex flex-col md:flex-row items-center gap-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-700">
            <Zap size={100} />
          </div>
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
            <Sparkles size={32} className="text-white" />
          </div>
          <div className="space-y-1 relative z-10">
            <p className="text-[10px] font-black text-white/60 uppercase tracking-widest">Conseil Stratégique Gemini</p>
            <p className="text-lg font-bold italic leading-relaxed">"{geminiInsight}"</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {getKPIs().map((kpi, idx) => (
          <KPICard key={idx} {...kpi} />
        ))}
      </div>
      
      <div className={`bg-gradient-to-br ${user.role === 'superviseur' ? 'from-slate-900 to-slate-800' : 'from-orange-950 to-slate-900'} p-10 md:p-14 rounded-[3.5rem] shadow-2xl relative overflow-hidden group`}>
        <div className="absolute -top-12 -right-12 p-8 text-white/5 group-hover:text-white/10 transition-all duration-1000 rotate-12 group-hover:rotate-0 scale-110 group-hover:scale-100">
          {user.role === 'superviseur' ? <BarChart3 size={280} /> : <Sparkles size={280} />}
        </div>
        <div className="relative z-10 max-w-2xl space-y-6">
          <div className={`w-16 h-1 ${user.role === 'superviseur' ? 'bg-amber-500' : 'bg-orange-500'} rounded-full mb-8`}></div>
          <h3 className="text-3xl font-black text-white leading-tight">
            {user.role === 'superviseur' ? 'Analyse de l\'activité en temps réel' : 'Accélérez votre croissance'}
          </h3>
          <p className="text-slate-400 leading-relaxed font-medium text-xl">
            {user.role === 'superviseur' 
              ? "Accédez aux metrics de conversion par agent et supervisez le pipe de vente global pour assurer la croissance d'Aftras Solutions."
              : "Aftras CRM vous accompagne dans chaque étape de la vente. Suivez vos leads et optimisez vos transactions pour Africa Trading Solutions."
            }
          </p>
          <div className="pt-4">
             <button className={`px-8 py-4 ${user.role === 'superviseur' ? 'bg-amber-600 hover:bg-amber-500' : 'bg-orange-600 hover:bg-orange-500'} text-white rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-xl shadow-black/40 active:scale-95`}>
               {user.role === 'superviseur' ? 'Exporter les rapports PDF →' : 'Voir mes objectifs →'}
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
