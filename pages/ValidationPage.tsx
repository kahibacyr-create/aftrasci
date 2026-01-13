
import React, { useState } from 'react';
import { User } from '../types';
import { useStore, store } from '../services/store';
import { ClipboardCheck, CheckCircle2, XCircle, ShoppingBag, Search, Eye } from 'lucide-react';

export default function ValidationPage({ user }: { user: User }) {
  const { sales } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  
  const pendingSales = sales.filter(s => s.status === 'pending');
  
  const filteredSales = pendingSales.filter(s => 
    s.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.agentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <ClipboardCheck className="text-violet-600" size={32} /> 
            {user.role === 'superviseur' ? 'Flux de Validation' : 'Validation des Ventes'}
          </h2>
          <p className="text-slate-500 font-medium">
            {user.role === 'superviseur' 
              ? 'Consultez les transactions en attente de validation administrative.' 
              : 'Examinez et validez les transactions soumises par les agents.'}
          </p>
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
          <div key={s.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.02)] relative overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-amber-500 text-white text-[10px] font-black uppercase rounded-bl-2xl shadow-sm tracking-widest">
              À valider
            </div>
            
            <div className="mb-6">
              <h3 className="font-black text-xl text-slate-900 mb-1">{s.clientName}</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Soumis par {s.agentName}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm mb-8 bg-slate-50 p-6 rounded-[2rem] border border-slate-50">
              <div>
                <p className="text-slate-400 uppercase text-[9px] font-black tracking-widest mb-1">CA Brut</p>
                <p className="font-black text-slate-900 text-lg">{s.CA.toLocaleString('fr-FR')} <span className="text-[10px] opacity-50">XOF</span></p>
              </div>
              <div>
                <p className="text-slate-400 uppercase text-[9px] font-black tracking-widest mb-1">Marge</p>
                <p className="font-black text-slate-900 text-lg">{s.MR.toLocaleString('fr-FR')} <span className="text-[10px] opacity-50">XOF</span></p>
              </div>
              <div className="col-span-2 pt-4 border-t border-slate-200 mt-2">
                <p className="text-emerald-700/60 uppercase text-[9px] font-black tracking-widest mb-1">Bénéfice Net Projeté</p>
                <p className="font-black text-emerald-600 text-2xl tracking-tight">{s.benefit.toLocaleString('fr-FR')} <span className="text-sm opacity-60">XOF</span></p>
              </div>
            </div>

            <div className="mt-auto">
              {user.role === 'admin' ? (
                <div className="flex gap-3">
                  <button 
                    onClick={() => store.validateSale(s.id, user.uid)}
                    className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl text-sm font-black hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-2 active:scale-95"
                  >
                    <CheckCircle2 size={18} strokeWidth={2.5} /> Valider la vente
                  </button>
                  <button 
                    className="flex-1 py-4 bg-slate-50 text-slate-400 rounded-2xl text-sm font-black hover:bg-red-50 hover:text-red-600 transition-all flex items-center justify-center active:scale-95"
                    title="Rejeter"
                  >
                    <XCircle size={20} />
                  </button>
                </div>
              ) : (
                <div className="w-full py-4 bg-slate-50 rounded-2xl flex items-center justify-center gap-3 text-slate-400 border border-slate-100">
                  <Eye size={18} />
                  <span className="text-xs font-black uppercase tracking-widest">Consultation uniquement</span>
                </div>
              )}
            </div>
          </div>
        ))}
        {filteredSales.length === 0 && (
          <div className="col-span-full py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
            <ClipboardCheck className="mx-auto text-slate-100 mb-6" size={80} />
            <p className="text-slate-400 font-bold text-xl">Aucune vente ne correspond à votre recherche.</p>
          </div>
        )}
      </div>
    </div>
  );
}
