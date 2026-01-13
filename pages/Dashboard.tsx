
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
    <div className="fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {getKPIs().map((kpi, idx) => (
          <KPICard key={idx} {...kpi} />
        ))}
      </div>
    </div>
  );
}
