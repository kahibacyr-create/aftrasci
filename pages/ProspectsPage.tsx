
import React, { useState } from 'react';
import { User, Prospect } from '../types';
import { useStore, store } from '../services/store';
import { UserPlus, MapPin, Phone, Mail, Info, CheckCircle2, X, AlertCircle, Calendar, Search, User as UserIcon, MessageSquare, Tag } from 'lucide-react';

export default function ProspectsPage({ user }: { user: User }) {
  const { prospects, users } = useStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedProspect, setSelectedProspect] = useState<Prospect | null>(null);
  const [confirmModalProspect, setConfirmModalProspect] = useState<Prospect | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Superviseur voit TOUT, Agent voit les siens
  const displayedProspects = user.role === 'agent' 
    ? prospects.filter(p => p.agentId === user.uid) 
    : prospects;
  
  const filteredProspects = displayedProspects.filter(p => 
    `${p.firstName} ${p.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getAgentName = (agentId: string) => {
    const agent = users.find(u => u.uid === agentId);
    return agent ? `${agent.firstName} ${agent.lastName}` : 'N/A';
  };

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    store.addProspect({
      firstName: fd.get('firstName') as string,
      lastName: fd.get('lastName') as string,
      email: fd.get('email') as string,
      phone: fd.get('phone') as string,
      location: fd.get('location') as string,
      productInterest: fd.get('productInterest') as string,
      comment: fd.get('comment') as string,
      agentId: user.uid,
    });
    setShowAddModal(false);
  };

  const handleConfirmFinal = () => {
    if (confirmModalProspect) {
      store.confirmProspect(confirmModalProspect.id);
      setConfirmModalProspect(null);
    }
  };

  return (
    <div className="space-y-8 fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            {user.role === 'agent' ? 'Mes Prospects' : 'Pipeline Global Prospects'}
          </h2>
          <p className="text-slate-500 font-medium">Acquisition et conversion de leads {user.role === 'superviseur' && 'inter-agents'}.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 flex-1 lg:justify-end">
          <div className="relative group flex-1 max-w-md">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Rechercher un prospect..." 
              className="pl-14 pr-6 py-4 rounded-3xl border border-slate-100 w-full outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all bg-white font-bold shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {user.role === 'agent' && (
            <button 
              onClick={() => setShowAddModal(true)}
              className="flex items-center justify-center gap-3 px-8 py-4 bg-orange-600 text-white font-black rounded-2xl hover:bg-orange-700 shadow-xl shadow-orange-200 transition-all hover:scale-105 active:scale-95 whitespace-nowrap"
            >
              <UserPlus size={20} strokeWidth={2.5} /> Nouveau Prospect
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProspects.map(p => (
          <div key={p.id} className="group bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-500 flex flex-col relative overflow-hidden">
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${p.status === 'confirmé' ? 'bg-emerald-500' : 'bg-orange-500'}`}></div>

            <div className="flex justify-between items-start mb-6">
              <div className="space-y-1">
                <h3 className="text-xl font-black text-slate-900 group-hover:text-orange-600 transition-colors">{p.firstName} {p.lastName}</h3>
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  p.status === 'confirmé' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${p.status === 'confirmé' ? 'bg-emerald-500' : 'bg-orange-500 animate-pulse'}`}></span>
                  {p.status}
                </div>
              </div>
              <button 
                onClick={() => setSelectedProspect(p)}
                className="p-3 text-slate-300 hover:text-orange-600 hover:bg-orange-50 rounded-2xl transition-all"
              >
                <Info size={22} />
              </button>
            </div>
            
            <div className="space-y-4 mb-8 flex-1">
              <div className="flex items-center gap-3 text-slate-500 font-medium bg-slate-50 p-3 rounded-2xl">
                <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-slate-400 shadow-sm"><MapPin size={16} /></div>
                <span className="text-sm">{p.location}</span>
              </div>
              <div className="flex items-center justify-between text-slate-500 font-medium bg-slate-50 p-3 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-slate-400 shadow-sm"><UserIcon size={16} /></div>
                  <span className="text-sm font-bold truncate max-w-[120px]">{getAgentName(p.agentId)}</span>
                </div>
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Agent</span>
              </div>
            </div>

            {p.status === 'en cours' && user.role === 'agent' && (
              <button 
                onClick={() => setConfirmModalProspect(p)}
                className="w-full py-4 bg-emerald-50 text-emerald-600 font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-emerald-600 hover:text-white transition-all duration-300 shadow-sm group/btn"
              >
                <CheckCircle2 size={20} className="group-hover/btn:scale-110 transition-transform" /> Confirmer Prospect
              </button>
            )}

            {user.role === 'superviseur' && (
               <div className="w-full py-4 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center font-black text-[10px] uppercase tracking-widest border border-dashed border-slate-200">
                  Vue Supervision
               </div>
            )}
          </div>
        ))}
        {filteredProspects.length === 0 && (
          <div className="col-span-full py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100 flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-200"><Search size={40} /></div>
            <p className="text-slate-400 font-bold text-xl">Aucun prospect trouvé.</p>
          </div>
        )}
      </div>

      {/* Nouveau Prospect Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md fade-in">
          <div className="bg-white rounded-[3rem] w-full max-w-2xl p-10 shadow-2xl relative border border-white transform transition-all duration-300 scale-100 animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-10 right-10 w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 hover:text-red-500 transition-all"
            >
              <X size={24} />
            </button>

            <div className="mb-10">
              <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-[1.5rem] flex items-center justify-center mb-6 shadow-inner">
                <UserPlus size={32} strokeWidth={2.5} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Ajouter un Prospect</h2>
              <p className="text-slate-500 font-medium">Enregistrez un nouveau lead dans Aftras CRM</p>
            </div>

            <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Prénom</label>
                <div className="relative group">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={18} />
                  <input name="firstName" required className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-bold" placeholder="Ex: Jean" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Nom</label>
                <input name="lastName" required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-bold" placeholder="Ex: Dupont" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">E-mail</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={18} />
                  <input name="email" type="email" required className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-bold" placeholder="jean.dupont@mail.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Téléphone</label>
                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={18} />
                  <input name="phone" required className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-bold" placeholder="+225 00 00 00 00" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Ville / Localisation</label>
                <div className="relative group">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={18} />
                  <input name="location" required className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-bold" placeholder="Ex: Abidjan" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Produit d'intérêt</label>
                <div className="relative group">
                  <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={18} />
                  <input name="productInterest" required className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-bold" placeholder="Ex: Solution de Trading" />
                </div>
              </div>
              <div className="col-span-full space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Commentaires / Notes</label>
                <div className="relative group">
                  <MessageSquare className="absolute left-4 top-4 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={18} />
                  <textarea name="comment" rows={3} className="w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-bold resize-none" placeholder="Détails du premier contact..."></textarea>
                </div>
              </div>
              <div className="col-span-full flex gap-4 pt-6">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-5 rounded-2xl bg-slate-100 text-slate-500 font-black hover:bg-slate-200 transition-all">Annuler</button>
                <button type="submit" className="flex-[2] py-5 rounded-2xl bg-orange-600 text-white font-black hover:bg-orange-700 shadow-xl shadow-orange-100 transition-all active:scale-95">Créer le Prospect</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmModalProspect && user.role === 'agent' && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md fade-in">
          <div className="bg-white rounded-[3rem] w-full max-w-md p-10 shadow-2xl transform transition-all duration-500 scale-100 border border-white">
            <div className="w-24 h-24 bg-emerald-50 text-emerald-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
              <AlertCircle size={48} strokeWidth={2.5} />
            </div>
            
            <div className="text-center mb-10">
              <h2 className="text-3xl font-black text-slate-900 mb-3">Confirmer le transfert ?</h2>
              <p className="text-slate-500 font-medium text-lg px-2">
                Vous transformez <span className="text-orange-600 font-black">{confirmModalProspect.firstName} {confirmModalProspect.lastName}</span> en client officiel.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button onClick={handleConfirmFinal} className="w-full py-5 rounded-2xl bg-emerald-600 text-white font-black hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 active:scale-95">Valider le transfert</button>
              <button onClick={() => setConfirmModalProspect(null)} className="w-full py-4 rounded-2xl text-slate-400 font-bold hover:text-slate-600 transition-all">Annuler</button>
            </div>
          </div>
        </div>
      )}

      {/* Prospect Details Modal (Optionnel mais recommandé pour info rapide) */}
      {selectedProspect && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md fade-in">
          <div className="bg-white rounded-[3rem] w-full max-w-md p-10 shadow-2xl relative border border-white">
            <button onClick={() => setSelectedProspect(null)} className="absolute top-8 right-8 text-slate-400 hover:text-red-500"><X size={24} /></button>
            <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
              <Info size={32} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">{selectedProspect.firstName} {selectedProspect.lastName}</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">Prospect • {selectedProspect.status}</p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl">
                <Phone size={18} className="text-orange-500" />
                <span className="font-bold text-slate-700">{selectedProspect.phone}</span>
              </div>
              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl">
                <Mail size={18} className="text-orange-500" />
                <span className="font-bold text-slate-700 truncate">{selectedProspect.email}</span>
              </div>
              <div className="p-4 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Note de contact</p>
                <p className="text-sm font-medium text-slate-600 leading-relaxed italic">"{selectedProspect.comment || 'Aucune note.'}"</p>
              </div>
            </div>
            <button onClick={() => setSelectedProspect(null)} className="w-full mt-10 py-4 bg-slate-900 text-white rounded-2xl font-black">Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
