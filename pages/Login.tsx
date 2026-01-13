
import React, { useState } from 'react';
import { AlertCircle, ShieldCheck, User as UserIcon, Eye } from 'lucide-react';
import { store } from '../services/store';
import { UserRole } from '../types';
import Logo from '../components/Logo';

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      await store.loginWithGoogle();
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue lors de la connexion.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (role: UserRole) => {
    store.loginAsDemo(role);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden bg-slate-50">
      <div className="absolute top-0 -left-20 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>

      <div className="w-full max-w-md bg-white rounded-[3rem] shadow-2xl shadow-orange-200/50 border border-white p-10 fade-in relative z-10 backdrop-blur-sm text-center">
        <div className="flex flex-col items-center mb-10">
          <div className="mb-8 transform hover:scale-110 transition-transform duration-500 cursor-default">
            <Logo size="lg" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Aftras CRM</h1>
          <p className="text-slate-400 mt-3 font-bold uppercase text-[10px] tracking-[0.3em]">Africa Trading Solutions CI</p>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
            <p className="text-slate-600 font-medium leading-relaxed text-sm">
              Plateforme privée. Connectez-vous avec votre compte professionnel autorisé.
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-2xl border border-red-100 fade-in text-left">
              <AlertCircle size={20} className="shrink-0" />
              <p className="text-sm font-bold leading-tight">{error}</p>
            </div>
          )}

          <button 
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full bg-white hover:bg-slate-50 text-slate-700 font-black py-5 rounded-2xl border border-slate-200 shadow-sm active:scale-[0.98] transition-all flex items-center justify-center gap-4 group"
          >
            {loading ? (
              <span className="w-6 h-6 border-4 border-slate-200 border-t-orange-600 rounded-full animate-spin"></span>
            ) : (
              <>
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6" />
                Se connecter avec Google
              </>
            )}
          </button>

          <div className="pt-6 border-t border-slate-100">
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Accès rapide (Mode Démo)</p>
             <div className="grid grid-cols-3 gap-3">
                <button 
                  onClick={() => handleDemoLogin('admin')}
                  className="flex flex-col items-center gap-2 p-3 bg-indigo-50 text-indigo-600 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all group"
                >
                  <ShieldCheck size={20} />
                  <span className="text-[9px] font-black uppercase">Admin</span>
                </button>
                <button 
                  onClick={() => handleDemoLogin('agent')}
                  className="flex flex-col items-center gap-2 p-3 bg-orange-50 text-orange-600 rounded-2xl hover:bg-orange-600 hover:text-white transition-all group"
                >
                  <UserIcon size={20} />
                  <span className="text-[9px] font-black uppercase">Agent</span>
                </button>
                <button 
                  onClick={() => handleDemoLogin('superviseur')}
                  className="flex flex-col items-center gap-2 p-3 bg-emerald-50 text-emerald-600 rounded-2xl hover:bg-emerald-600 hover:text-white transition-all group"
                >
                  <Eye size={20} />
                  <span className="text-[9px] font-black uppercase">Super</span>
                </button>
             </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-50">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Africa Trading Solutions CRM v2.5</p>
        </div>
      </div>
    </div>
  );
}
