
import React, { useState } from 'react';
import { useStore, store } from '../services/store';
import { User } from '../types';
import { Palette, Image as ImageIcon, Trash2, Upload, Check, AlertCircle, User as UserIcon } from 'lucide-react';
import Logo from '../components/Logo';

export default function SettingsPage({ user }: { user: User }) {
  const { appLogo } = useStore();
  const [preview, setPreview] = useState<string | null>(appLogo);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Le fichier est trop volumineux (max 2Mo)");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreview(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveLogo = () => {
    store.setAppLogo(preview);
  };

  const resetLogo = () => {
    if (confirm("Voulez-vous réinitialiser le logo par défaut ?")) {
      setPreview(null);
      store.setAppLogo(null);
    }
  };

  return (
    <div className="space-y-10 fade-in">
      <div className="space-y-1">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
          <Palette className="text-orange-600" size={32} /> Paramètres de Marque
        </h2>
        <p className="text-slate-500 font-medium">Personnalisez l'identité visuelle de votre instance Aftras CRM.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
          <div className="space-y-4">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <ImageIcon size={20} className="text-orange-500" /> Logo de l'entreprise
            </h3>
            <p className="text-sm text-slate-400 font-medium">Le logo s'affichera sur la page de connexion, la barre de navigation et les formulaires publics.</p>
          </div>

          <div className="flex flex-col items-center gap-8 p-10 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
             <div className="relative group">
               {preview ? (
                 <img src={preview} alt="Preview" className="w-32 h-32 object-contain" />
               ) : (
                 <Logo size="xl" />
               )}
               <div className="absolute inset-0 bg-black/40 rounded-2xl opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
                  <Upload className="text-white" size={32} />
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                    onChange={handleLogoUpload}
                  />
               </div>
             </div>
             
             <div className="text-center">
               <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Aperçu en temps réel</p>
               <p className="text-[10px] text-slate-300 mt-2">Format suggéré : PNG transparent 512x512px</p>
             </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={saveLogo}
              disabled={preview === appLogo}
              className={`flex-1 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${
                preview === appLogo 
                  ? 'bg-slate-100 text-slate-300' 
                  : 'bg-orange-600 text-white hover:bg-orange-700 shadow-xl shadow-orange-100 active:scale-95'
              }`}
            >
              <Check size={18} /> Enregistrer
            </button>
            <button 
              onClick={resetLogo}
              className="px-6 py-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-600 hover:text-white transition-all"
              title="Réinitialiser"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>

        <div className="bg-slate-900 p-10 rounded-[3rem] text-white space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Palette size={200} />
          </div>
          
          <div className="relative z-10 space-y-6">
            <h3 className="text-xl font-black flex items-center gap-2">
              <AlertCircle size={20} className="text-orange-400" /> Guide de Style
            </h3>
            <div className="space-y-4 text-slate-400 text-sm leading-relaxed">
              <p>• <strong>Cohérence :</strong> Utilisez un logo avec un fond transparent pour une intégration parfaite dans la barre de navigation.</p>
              <p>• <strong>Visibilité :</strong> Assurez-vous que le logo est lisible en petit format (32px) pour la version mobile.</p>
              <p>• <strong>Couleurs :</strong> Votre CRM utilise principalement le Orange (#f97316) et le Indigo (#4f46e5). Un logo contrasté fonctionnera mieux.</p>
            </div>

            <div className="pt-10">
               <div className="p-6 bg-white/5 rounded-3xl border border-white/10 space-y-4">
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Aperçu Barre de Nav</p>
                  <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl">
                    {preview ? <img src={preview} className="w-8 h-8 object-contain" /> : <Logo size="sm" />}
                    <span className="font-black text-white">Aftras CRM</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
