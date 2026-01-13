
import React, { useState, useEffect } from 'react';
import { User, Client } from '../types';
import { useStore, store } from '../services/store';
import { BadgeDollarSign, Info, Search, Calendar, User as UserIcon, Tag, MapPin, Phone, Mail, X, ClipboardList, TrendingUp, Sparkles, ReceiptEuro, WalletMinimal } from 'lucide-react';

export default function ClientsPage({ user }: { user: User }) {
  const { clients, users } = useStore();
  const [filter, setFilter] = useState('');
  const [saleModal, setSaleModal] = useState<Client | null>(null);
  const [detailsModal, setDetailsModal] = useState<Client | null>(null);
  
  // State for live calculation in sale modal
  const [caInput, setCaInput] = useState<string>('');
  const [mrInput, setMrInput] = useState<string>('');

  const displayedClients = user.role === 'agent' 
    ? clients.filter(c => c.agentId === user.uid) 
    : clients;

  const filteredClients = displayedClients.filter(c => 
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(filter.toLowerCase())
  );

  const getAgentName = (agentId: string) => {
    const agent = users.find(u => u.uid === agentId);
    return agent ? `${agent.firstName} ${agent.lastName}` : 'Agent inconnu';
  };

  const handleCreateSale = (e: React.FormEvent) => {
    e.preventDefault();
    if (!saleModal) return;
    const ca = parseFloat(caInput);
    const mr = parseFloat(mrInput);
    
    if (isNaN(ca) || isNaN(mr)) {
      alert("Veuillez saisir des montants valides.");
      return;
    }

    store.createSale(saleModal.id, saleModal.agentId, ca, mr);
    setSaleModal(null);
    setCaInput('');
    setMrInput('');
  };

  // Live calculation values
  const currentBenefit = Math.max(0, (parseFloat(caInput) || 0) - (parseFloat(mrInput) || 0));
  const currentCommission = currentBenefit * 0.15;

  return (
    <div className="space-y-10 fade-in">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-slate-100 pb-8">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-600 rounded-lg text-white shadow-lg shadow-orange-200 animate-pulse">
              <Sparkles size={16} />
            </div>
            <span className="text-[10px] font-black text-orange-600 uppercase tracking-[0.3em]">Gestion Portefeuille</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter flex items-center gap-4">
            {user.role === 'agent' ? (
              <span className="shimmer-text">Mes Clients</span>
            ) : (
              <span className="text-slate-900">Base Clients</span>
            )}
          </h2>
          <p className="text-slate-500 font-medium text-lg max-w-xl">
            {user.role === 'agent' 
              ? "Suivi personnalisé de vos relations commerciales et conversion de leads." 
              : "Répertoire centralisé de l'ensemble des clients de l'organisation."}
          </p>
        </div>
        
        <div className="relative group w-full lg:w-96">
          <div className="absolute inset-0 bg-orange-500/5 blur-xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors z-10" size={20} />
          <input 
            type="text" 
            placeholder="Rechercher par nom..." 
            className="relative z-10 pl-14 pr-6 py-5 rounded-[2rem] border border-slate-100 w-full outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all bg-white font-bold shadow-sm text-slate-700"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
        {filteredClients.map(c => (
          <div key={c.id} className="group bg-white p-8 rounded-[3rem] border border-slate-50 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 relative flex flex-col overflow-hidden">
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-50 to-orange-100/50 text-orange-600 rounded-[1.5rem] flex items-center justify-center font-black text-xl shadow-inner group-hover:scale-110 transition-transform duration-500 border border-white">
                  {c.firstName[0]}{c.lastName[0]}
                </div>
                <div>
                  <h3 className="font-black text-slate-900 text-xl tracking-tight leading-none group-hover:text-orange-600 transition-colors">{c.firstName} {c.lastName}</h3>
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] mt-3 ${
                    c.status === 'vente conclue' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {c.status === 'vente conclue' ? <TrendingUp size={10} /> : <Calendar size={10} />}
                    {c.status}
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setDetailsModal(c)}
                className="p-3 text-slate-300 hover:text-orange-600 hover:bg-orange-50 rounded-2xl transition-all"
              >
                <Info size={24} />
              </button>
            </div>

            <div className="space-y-4 py-6 border-y border-slate-50 mb-8 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Localisation</span>
                <span className="font-black text-slate-700 text-sm">{c.location || 'N/A'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Agent responsable</span>
                <span className="font-black text-orange-600 text-sm">{getAgentName(c.agentId)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
               {user.role === 'admin' && c.status !== 'vente conclue' && (
                <button 
                  onClick={() => {
                    setCaInput('');
                    setMrInput('');
                    setSaleModal(c);
                  }}
                  className="col-span-1 flex items-center justify-center gap-3 py-4 bg-orange-600 text-white rounded-2xl font-black hover:bg-orange-700 shadow-xl shadow-orange-100 active:scale-95 transition-all text-sm"
                >
                  <BadgeDollarSign size={18} strokeWidth={2.5} /> Conclure
                </button>
              )}
              <button 
                onClick={() => setDetailsModal(c)}
                className={`${user.role === 'admin' && c.status !== 'vente conclue' ? 'col-span-1' : 'col-span-2'} flex items-center justify-center gap-3 py-4 bg-slate-50 text-slate-600 rounded-2xl font-black hover:bg-slate-100 transition-all text-sm`}
              >
                <ClipboardList size={18} strokeWidth={2.5} /> Fiche Info
              </button>
            </div>
          </div>
        ))}
        {filteredClients.length === 0 && (
          <div className="col-span-full py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
            <UserIcon className="mx-auto text-slate-100 mb-6" size={80} />
            <p className="text-slate-400 font-bold text-xl tracking-tight">Aucun client trouvé pour cette recherche.</p>
          </div>
        )}
      </div>

      {/* Sale Conclusion Modal */}
      {saleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md fade-in">
          <div className="bg-white rounded-[3rem] w-full max-w-lg p-10 shadow-2xl relative border border-white transform transition-all duration-300 scale-100 animate-in zoom-in-95">
             <button 
              onClick={() => setSaleModal(null)}
              className="absolute top-8 right-8 w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:text-red-500 transition-all"
            >
              <X size={20} />
            </button>

            <div className="mb-8">
              <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <ReceiptEuro size={32} strokeWidth={2.5} />
              </div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Conclure la Transaction</h2>
              <p className="text-slate-500 font-medium">Saisie des données financières pour <strong>{saleModal.firstName} {saleModal.lastName}</strong></p>
            </div>

            <form onSubmit={handleCreateSale} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Chiffre d'Affaires (CA)</label>
                  <input 
                    type="number" 
                    required 
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-black text-lg"
                    placeholder="0.00"
                    value={caInput}
                    onChange={(e) => setCaInput(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Marge de Revient (MR)</label>
                  <input 
                    type="number" 
                    required 
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-black text-lg"
                    placeholder="0.00"
                    value={mrInput}
                    onChange={(e) => setMrInput(e.target.value)}
                  />
                </div>
              </div>

              <div className="p-6 bg-slate-900 rounded-[2rem] text-white space-y-4 shadow-xl">
                 <div className="flex justify-between items-center pb-4 border-b border-white/10">
                    <span className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">Bénéfice Net Projeté</span>
                    <span className="text-xl font-black text-emerald-400">{currentBenefit.toLocaleString('fr-FR')} XOF</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <WalletMinimal size={16} className="text-orange-400" />
                      <span className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">Commission Agent (15%)</span>
                    </div>
                    <span className="text-xl font-black text-orange-400">{currentCommission.toLocaleString('fr-FR')} XOF</span>
                 </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => setSaleModal(null)}
                  className="flex-1 py-4 bg-slate-100 text-slate-500 rounded-2xl font-black hover:bg-slate-200 transition-all"
                >
                  Annuler
                </button>
                <button 
                  type="submit"
                  className="flex-[2] py-4 bg-orange-600 text-white rounded-2xl font-black hover:bg-orange-700 transition-all shadow-xl shadow-orange-100 flex items-center justify-center gap-2"
                >
                  <BadgeDollarSign size={20} /> Enregistrer la vente
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {detailsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md fade-in">
          <div className="bg-white rounded-[3rem] w-full max-w-xl p-10 shadow-2xl relative border border-white max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setDetailsModal(null)}
              className="absolute top-10 right-10 w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 hover:text-red-500 transition-all"
            >
              <X size={24} />
            </button>
            
            <div className="bg-orange-50 w-20 h-20 rounded-[2rem] flex items-center justify-center text-orange-600 mb-8 shadow-inner">
              <ClipboardList size={36} strokeWidth={2.5} />
            </div>
            
            <h2 className="text-3xl font-black text-slate-900 mb-10 tracking-tight leading-none">Dossier Client Permanent</h2>
            
            <div className="space-y-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block">Nom Complet</label>
                  <p className="font-black text-slate-900 text-xl">{detailsModal.firstName} {detailsModal.lastName}</p>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block">Agent Attitré</label>
                  <p className="font-black text-orange-600 text-xl">{getAgentName(detailsModal.agentId)}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-slate-50">
                <div className="bg-slate-50 p-6 rounded-3xl space-y-2">
                  <Phone className="text-orange-400" size={20}/>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mobile</p>
                  <p className="font-bold text-slate-800">{detailsModal.phone}</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-3xl space-y-2">
                  <Mail className="text-orange-400" size={20}/>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">E-mail</p>
                  <p className="font-bold text-slate-800 break-all">{detailsModal.email}</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-3xl space-y-2">
                  <MapPin className="text-orange-400" size={20}/>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ville</p>
                  <p className="font-bold text-slate-800">{detailsModal.location}</p>
                </div>
              </div>

              <div className="pt-8 space-y-6">
                <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Solution Souscrite / Intérêt</label>
                   <div className="bg-orange-600 p-6 rounded-3xl text-white font-black text-lg shadow-lg shadow-orange-100 flex items-center justify-between">
                     {detailsModal.productInterest}
                     <Tag size={20} className="opacity-50" />
                   </div>
                </div>
                <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Observations Agent</label>
                   <p className="text-slate-500 font-bold leading-relaxed bg-slate-50 p-6 rounded-3xl italic border-l-4 border-orange-200">
                     "{detailsModal.comment || 'Aucune observation enregistrée.'}"
                   </p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setDetailsModal(null)}
              className="w-full mt-12 py-5 bg-slate-900 text-white rounded-2xl font-black hover:bg-slate-800 transition-all shadow-2xl active:scale-95"
            >
              Fermer le dossier
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
