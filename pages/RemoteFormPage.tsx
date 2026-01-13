
import React, { useState } from 'react';
import { User, RemoteForm } from '../types';
import { useStore, store } from '../services/store';
import { Globe, Copy, Check, Eye, Trash2, CheckCircle, Clock, Calendar, User as UserIcon, MapPin, Tag, ArrowRight } from 'lucide-react';

export default function RemoteFormPage({ user }: { user: User }) {
  const { remoteForms } = useStore();
  const [copied, setCopied] = useState(false);
  const [selectedLead, setSelectedLead] = useState<RemoteForm | null>(null);

  const myLeads = remoteForms.filter(f => f.agentId === user.uid);
  const shareUrl = `${window.location.origin}${window.location.pathname}#/formulaire?agentId=${user.uid}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleValidate = (lead: RemoteForm) => {
    if (confirm(`Voulez-vous transformer ${lead.firstName} en prospect officiel ?`)) {
      store.validateRemoteForm(lead.id);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Supprimer ce lead définitivement ?")) {
      store.deleteRemoteForm(id);
    }
  };

  return (
    <div className="space-y-10 fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-4">
            <div className="p-3 bg-orange-50 text-orange-600 rounded-2xl shadow-inner"><Globe size={24} /></div>
            Gestion Formulaire Distant
          </h2>
          <p className="text-slate-500 font-medium ml-14">Diffusez votre lien et recevez des leads qualifiés en temps réel.</p>
        </div>

        <div className="bg-white p-6 rounded-[2.5rem] border border-orange-100 shadow-xl shadow-orange-50 flex flex-col sm:flex-row items-center gap-6 flex-1 max-w-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-orange-600"></div>
          <div className="flex-1 space-y-2">
            <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest">Votre lien personnel de capture</p>
            <p className="text-sm font-bold text-slate-400 truncate">{shareUrl}</p>
          </div>
          <button 
            onClick={copyToClipboard}
            className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${
              copied ? 'bg-emerald-600 text-white' : 'bg-orange-600 text-white hover:bg-orange-700 shadow-lg shadow-orange-100'
            }`}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? 'Copié !' : 'Partager Link'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {myLeads.map(lead => (
          <div key={lead.id} className="group bg-white p-8 rounded-[3rem] border border-slate-50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div className="space-y-1">
                <h3 className="text-xl font-black text-slate-900">{lead.firstName} {lead.lastName}</h3>
                <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-[9px] font-black uppercase tracking-widest w-fit">
                  <Clock size={10} className="animate-pulse" /> En attente
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setSelectedLead(lead)}
                  className="p-3 bg-slate-50 text-slate-400 hover:text-orange-600 rounded-2xl transition-all"
                >
                  <Eye size={20} />
                </button>
                <button 
                  onClick={() => handleDelete(lead.id)}
                  className="p-3 bg-slate-50 text-slate-400 hover:text-red-500 rounded-2xl transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>

            <div className="space-y-4 py-6 border-y border-slate-50 mb-8 flex-1">
              <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
                <Tag size={16} className="text-orange-400" /> {lead.productInterest}
              </div>
              <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
                <Calendar size={16} className="text-orange-400" /> {new Date(lead.createdAt).toLocaleDateString()}
              </div>
            </div>

            <button 
              onClick={() => handleValidate(lead)}
              className="w-full py-4 bg-emerald-50 text-emerald-600 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-emerald-600 hover:text-white transition-all shadow-sm group/btn"
            >
              <CheckCircle size={20} className="group-hover/btn:scale-110 transition-transform" /> Valider Lead
            </button>
          </div>
        ))}

        {myLeads.length === 0 && (
          <div className="col-span-full py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100 flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-200"><Globe size={40} /></div>
            <p className="text-slate-400 font-bold text-xl tracking-tight">Aucun lead reçu via votre formulaire distant.</p>
            <button onClick={copyToClipboard} className="text-orange-600 font-black text-xs uppercase tracking-[0.2em] hover:underline">Partagez votre lien pour commencer</button>
          </div>
        )}
      </div>

      {/* View Lead Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md fade-in">
          <div className="bg-white rounded-[3rem] w-full max-w-lg p-10 shadow-2xl relative border border-white">
            <div className="flex justify-between items-start mb-8">
              <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center shadow-inner">
                <UserIcon size={32} />
              </div>
              <button onClick={() => setSelectedLead(null)} className="p-3 text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={24} /></button>
            </div>
            
            <h2 className="text-3xl font-black text-slate-900 mb-2">{selectedLead.firstName} {selectedLead.lastName}</h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">Lead Distant • Reçu le {new Date(selectedLead.createdAt).toLocaleDateString()}</p>

            <div className="space-y-4 mb-10">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl space-y-1">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Téléphone</p>
                  <p className="font-bold text-slate-800">{selectedLead.phone}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl space-y-1">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Localisation</p>
                  <p className="font-bold text-slate-800">{selectedLead.location}</p>
                </div>
              </div>
              <div className="bg-slate-50 p-6 rounded-[2rem]">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Message du Prospect</p>
                <p className="text-slate-600 font-medium italic leading-relaxed">"{selectedLead.comment || 'Pas de message.'}"</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setSelectedLead(null)} className="flex-1 py-4 bg-slate-100 text-slate-500 rounded-2xl font-black">Fermer</button>
              <button 
                onClick={() => {
                  handleValidate(selectedLead);
                  setSelectedLead(null);
                }}
                className="flex-[2] py-4 bg-orange-600 text-white rounded-2xl font-black flex items-center justify-center gap-3 shadow-xl shadow-orange-100"
              >
                Transformer en Prospect <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
