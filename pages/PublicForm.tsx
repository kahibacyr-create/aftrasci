
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { store, useStore } from '../services/store';
import Logo from '../components/Logo';
import { Send, CheckCircle2, User as UserIcon, Mail, Phone, MapPin, Tag, MessageSquare, AlertTriangle } from 'lucide-react';

export default function PublicForm() {
  const [searchParams] = useSearchParams();
  const { users } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [agentName, setAgentName] = useState('votre conseiller');
  
  const agentId = searchParams.get('agentId');

  useEffect(() => {
    if (agentId) {
      const agent = users.find(u => u.uid === agentId);
      if (agent) setAgentName(`${agent.firstName} ${agent.lastName}`);
    }
  }, [agentId, users]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agentId) {
      alert("Erreur: Lien invalide (ID Agent manquant).");
      return;
    }

    const fd = new FormData(e.currentTarget);
    store.submitRemoteForm({
      firstName: fd.get('firstName') as string,
      lastName: fd.get('lastName') as string,
      email: fd.get('email') as string,
      phone: fd.get('phone') as string,
      location: fd.get('location') as string,
      productInterest: fd.get('productInterest') as string,
      comment: fd.get('comment') as string,
      agentId: agentId,
    });
    
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-[3.5rem] p-12 text-center shadow-2xl border border-white fade-in">
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-inner animate-bounce">
            <CheckCircle2 size={56} strokeWidth={2.5} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Demande reçue !</h2>
          <p className="text-slate-500 font-medium text-lg leading-relaxed">
            Merci pour votre intérêt. <strong>{agentName}</strong> examinera votre demande et vous recontactera dans les plus brefs délais.
          </p>
          <div className="mt-12 pt-10 border-t border-slate-50">
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Aftras Solutions CRM</p>
          </div>
        </div>
      </div>
    );
  }

  if (!agentId) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-center">
        <div className="max-w-md space-y-6">
          <div className="w-20 h-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle size={40} />
          </div>
          <h1 className="text-2xl font-black text-slate-900">Lien de formulaire expiré</h1>
          <p className="text-slate-500 font-medium">Ce lien n'est plus valide ou ne contient pas d'identifiant agent. Veuillez contacter votre conseiller.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-2xl mx-auto space-y-10">
        <div className="text-center space-y-4">
          <div className="mb-8 transform hover:scale-110 transition-transform duration-500 flex justify-center">
             <Logo size="lg" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none">Africa Trading Solutions</h1>
          <p className="text-slate-500 font-medium text-xl">Prenez contact avec <span className="text-orange-600 font-black">{agentName}</span></p>
        </div>

        <div className="bg-white rounded-[3.5rem] shadow-2xl shadow-slate-200/50 p-10 md:p-14 border border-white">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Prénom</label>
                <div className="relative group">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={20} />
                  <input name="firstName" required className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-bold text-slate-700" placeholder="Ex: Jean" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Nom</label>
                <input name="lastName" required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-bold text-slate-700" placeholder="Ex: Dupont" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Téléphone</label>
                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={20} />
                  <input name="phone" required className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-bold text-slate-700" placeholder="Ex: +225..." />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">E-mail</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={20} />
                  <input name="email" type="email" required className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-bold text-slate-700" placeholder="votre@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Ville</label>
                <div className="relative group">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={20} />
                  <input name="location" required className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-bold text-slate-700" placeholder="Ex: Abidjan" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Produit Souhaité</label>
                <div className="relative group">
                  <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={20} />
                  <input name="productInterest" required className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-bold text-slate-700" placeholder="Solution recherchée" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Votre message (Optionnel)</label>
              <div className="relative group">
                <MessageSquare className="absolute left-4 top-4 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={20} />
                <textarea name="comment" rows={4} className="w-full pl-12 pr-6 py-4 rounded-[2rem] bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-bold text-slate-700 resize-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
              </div>
            </div>

            <button type="submit" className="w-full py-6 bg-orange-600 text-white rounded-[2rem] font-black text-lg uppercase tracking-widest shadow-2xl shadow-orange-100 hover:bg-orange-700 hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center gap-4">
              <Send size={24} /> Envoyer ma demande
            </button>
          </form>
        </div>

        <div className="text-center pt-8">
           <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Africa Trading Solutions CRM v2.5</p>
        </div>
      </div>
    </div>
  );
}
