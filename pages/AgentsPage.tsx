
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { useStore, store } from '../services/store';
import { UserCircle, Shield, Power, Search, UserPlus, Mail, X } from 'lucide-react';

export default function AgentsPage({ user }: { user: User }) {
  const { users } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showInviteModal, setShowInviteModal] = useState(false);
  
  const agents = users.filter(u => u.role !== 'admin');
  
  const filteredAgents = agents.filter(a => 
    `${a.firstName} ${a.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleWhitelist = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = fd.get('email') as string;
    const firstName = fd.get('firstName') as string;
    const lastName = fd.get('lastName') as string;
    const role = fd.get('role') as UserRole;

    await store.whitelistMember(email, firstName, lastName, role);
    setShowInviteModal(false);
  };

  return (
    <div className="space-y-8 fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Gestion des Membres</h2>
          <p className="text-slate-500 font-medium">Contrôlez les accès et gérez la liste blanche.</p>
        </div>
        
        <div className="flex gap-4">
          <div className="relative group w-full sm:w-64">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Rechercher..." 
              className="pl-12 pr-6 py-3 rounded-2xl border border-slate-100 w-full outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all bg-white font-bold shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {user.role === 'admin' && (
            <button 
              onClick={() => setShowInviteModal(true)}
              className="px-6 py-3 bg-orange-600 text-white font-black rounded-2xl flex items-center gap-3 hover:bg-orange-700 transition-all shadow-lg shadow-orange-100"
            >
              <UserPlus size={20} /> Autoriser Membre
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredAgents.map(a => (
          <div key={a.uid} className={`group bg-white p-8 rounded-[3rem] border transition-all duration-500 relative flex flex-col ${
            a.status === 'inactif' 
              ? 'border-red-100 opacity-80' 
              : 'border-slate-50 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.1)] hover:-translate-y-2'
          }`}>
            <div className="flex items-center gap-5 mb-8">
              <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500 ${
                a.role === 'superviseur' ? 'bg-indigo-50 text-indigo-600' : 'bg-blue-50 text-blue-600'
              }`}>
                {a.role === 'superviseur' ? <Shield size={32} /> : <UserCircle size={32} />}
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-xl tracking-tight leading-none group-hover:text-orange-600 transition-colors">{a.firstName} {a.lastName}</h3>
                <div className="flex items-center gap-2 mt-3">
                  <div className={`w-1.5 h-1.5 rounded-full ${a.status === 'actif' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{a.role} • {a.status}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 py-6 border-y border-slate-50 mb-8 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">E-mail</span>
                <span className="font-black text-slate-700 text-sm truncate max-w-[150px]">{a.email}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Compte Google</span>
                <span className="font-black text-emerald-600 text-[10px] uppercase tracking-tighter flex items-center gap-1">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> lié
                </span>
              </div>
            </div>

            {user.role === 'admin' && (
              <button 
                onClick={() => {
                   if (confirm(`Voulez-vous ${a.status === 'actif' ? 'désactiver' : 'activer'} cet utilisateur ?`)) {
                     store.toggleUserStatus(a.uid);
                   }
                }}
                className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-black transition-all shadow-sm active:scale-95 ${
                  a.status === 'actif' 
                    ? 'bg-red-50 text-red-600 hover:bg-red-600 hover:text-white' 
                    : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white'
                }`}
              >
                <Power size={20} /> {a.status === 'actif' ? 'Désactiver' : 'Activer'}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* MODAL INVITE (Whitelist) */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md fade-in">
          <div className="bg-white rounded-[3rem] w-full max-w-md p-10 shadow-2xl relative border border-white">
            <button onClick={() => setShowInviteModal(false)} className="absolute top-8 right-8 text-slate-400 hover:text-red-500 transition-colors">
              <X size={24} />
            </button>
            <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <UserPlus size={32} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">Autoriser un nouveau membre</h3>
            <p className="text-slate-500 font-medium mb-8">L'utilisateur pourra alors se connecter avec son compte Google.</p>

            <form onSubmit={handleWhitelist} className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Google autorisé</label>
                <input name="email" type="email" required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold" placeholder="agent@gmail.com" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Prénom</label>
                  <input name="firstName" required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold" placeholder="Jean" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nom</label>
                  <input name="lastName" required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold" placeholder="Dupont" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Rôle</label>
                <select name="role" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold outline-none">
                  <option value="agent">Agent</option>
                  <option value="superviseur">Superviseur</option>
                  <option value="admin">Administrateur</option>
                </select>
              </div>
              <button type="submit" className="w-full py-5 bg-orange-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-orange-100 mt-4 hover:bg-orange-700 transition-all active:scale-95">
                Ajouter à la Whitelist
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
