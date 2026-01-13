
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation, Outlet } from 'react-router-dom';
import { User, UserRole } from './types';
import { store, useStore } from './services/store';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProspectsPage from './pages/ProspectsPage';
import ClientsPage from './pages/ClientsPage';
import SalesPage from './pages/SalesPage';
import ValidationPage from './pages/ValidationPage';
import CommissionsPage from './pages/CommissionsPage';
import AgentsPage from './pages/AgentsPage';
import RemoteFormPage from './pages/RemoteFormPage';
import PublicForm from './pages/PublicForm';
import SettingsPage from './pages/SettingsPage';
import Logo from './components/Logo';
import {
  LayoutDashboard,
  Users,
  UserPlus,
  BadgeDollarSign,
  Bell,
  UserCircle,
  LogOut,
  X,
  Menu,
  LucideIcon,
  ShoppingBag,
  HandCoins,
  ClipboardCheck,
  Eye,
  Globe,
  Settings,
  Palette
} from 'lucide-react';

interface SidebarLinkProps {
  to: string;
  icon: LucideIcon;
  label: string;
  active: boolean;
}

const SidebarLink: React.FC<SidebarLinkProps> = ({ to, icon: Icon, label, active }) => (
  <Link 
    to={to} 
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-orange-600 text-white shadow-lg shadow-orange-900/40' 
        : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </Link>
);

const RoleSwitcher = ({ currentRole }: { currentRole: UserRole }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all border-4 border-white"
      >
        <Settings size={24} className={isOpen ? 'rotate-90' : 'rotate-0'} />
      </button>
      
      {isOpen && (
        <div className="absolute bottom-20 right-0 bg-white rounded-3xl shadow-2xl border border-slate-100 p-4 w-48 fade-in space-y-2">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 px-2">Changer de vue</p>
          {(['admin', 'agent', 'superviseur'] as UserRole[]).map(role => (
            <button
              key={role}
              onClick={() => {
                store.loginAsDemo(role);
                setIsOpen(false);
              }}
              className={`w-full px-4 py-3 rounded-xl text-left text-xs font-black uppercase tracking-widest transition-all ${
                currentRole === role ? 'bg-orange-600 text-white' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

interface NavbarProps {
  user: User;
  onLogout: () => void;
  onOpenProfile: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onOpenProfile }) => {
  const location = useLocation();
  const [showNotif, setShowNotif] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { notifications } = useStore();

  return (
    <>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-64 bg-slate-950 border-r border-slate-900 z-50 transform transition-transform duration-300 md:hidden ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <span className="text-white font-black text-lg">Menu</span>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 text-slate-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-4 space-y-2">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Menu Principal</p>
          {[
            { to: '/', icon: LayoutDashboard, label: 'Tableau de bord' },
            ...(user.role === 'admin' ? [
              { to: '/clients', icon: Users, label: 'Clients' },
              { to: '/validation', icon: ClipboardCheck, label: 'Validation' },
              { to: '/sales', icon: ShoppingBag, label: 'Historique Ventes' },
              { to: '/commissions', icon: HandCoins, label: 'Commissions' },
              { to: '/agents', icon: UserPlus, label: 'Membres' },
              { to: '/settings', icon: Palette, label: 'Paramètres' },
            ] : user.role === 'agent' ? [
              { to: '/prospects', icon: UserPlus, label: 'Prospects' },
              { to: '/formulaire-distant', icon: Globe, label: 'Leads Distants' },
              { to: '/clients', icon: Users, label: 'Clients' },
              { to: '/sales', icon: ShoppingBag, label: 'Mes Ventes' },
              { to: '/commissions', icon: HandCoins, label: 'Mes Commissions' },
            ] : [
              { to: '/clients', icon: Users, label: 'Vue Clients' },
              { to: '/validation', icon: ClipboardCheck, label: 'Vue Validation' },
              { to: '/sales', icon: ShoppingBag, label: 'Registre Ventes' },
              { to: '/commissions', icon: HandCoins, label: 'Suivi Commissions' },
              { to: '/agents', icon: UserPlus, label: 'Membres' },
            ])
          ].map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                location.pathname === link.to
                  ? 'bg-orange-600 text-white shadow-lg shadow-orange-900/40'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
              }`}
            >
              <link.icon size={20} />
              <span className="font-medium">{link.label}</span>
            </Link>
          ))}

          <div className="pt-8 border-t border-slate-800 mt-8">
            <button
              onClick={() => {
                onLogout();
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-all font-bold"
            >
              <LogOut size={20} />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </div>

      <nav className="sticky top-0 z-40 bg-white/70 backdrop-blur-lg border-b border-slate-200/60 px-4 sm:px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <Menu size={24} />
          </button>

          <Logo size="sm" />
          <h1 className="text-lg sm:text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-indigo-600 tracking-tight">Aftras CRM</h1>
          {user.role === 'superviseur' && (
            <div className="ml-2 sm:ml-4 flex items-center gap-2 px-2 sm:px-3 py-1 bg-amber-50 border border-amber-100 rounded-full">
              <Eye size={12} className="text-amber-600" />
              <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest hidden sm:inline">Mode Supervision</span>
            </div>
          )}
        </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <button 
            onClick={() => setShowNotif(!showNotif)}
            className="p-2 text-slate-500 hover:bg-white rounded-full transition-all relative border border-transparent hover:border-slate-100"
          >
            <Bell size={22} />
            {notifications.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            )}
          </button>
          
          {showNotif && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden fade-in">
              <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-sm">Notifications</h3>
                <button onClick={() => setShowNotif(false)} className="text-slate-400 hover:text-slate-600"><X size={18}/></button>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="p-8 text-center text-slate-400 text-sm italic">Aucune notification</p>
                ) : (
                  notifications.map(n => (
                    <div key={n.id} className="p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
                      <p className="text-sm text-slate-800 leading-tight mb-1">{n.message}</p>
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{new Date(n.timestamp).toLocaleTimeString()}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900">{user.firstName} {user.lastName}</p>
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{user.role}</p>
          </div>
          <button 
            onClick={onOpenProfile}
            className="w-10 h-10 bg-white text-slate-600 rounded-full flex items-center justify-center hover:bg-orange-50 hover:text-orange-600 transition-all border border-slate-200 shadow-sm"
          >
            <UserCircle size={24} />
          </button>
        </div>
      </div>
    </nav>
    </>
  );
};

interface ProtectedLayoutProps {
  user: User;
  children: React.ReactNode;
  onLogout: () => void;
  onOpenProfile: () => void;
}

const ProtectedLayout: React.FC<{ user: User }> = ({ user }) => {
  const location = useLocation();
  const [isSidebarOpen] = useState(true);

  const getLinks = (role: UserRole) => {
    const common = [
      { to: '/', icon: LayoutDashboard, label: 'Tableau de bord' }
    ];

    if (role === 'admin') return [
      ...common,
      { to: '/clients', icon: Users, label: 'Clients' },
      { to: '/validation', icon: ClipboardCheck, label: 'Validation' },
      { to: '/sales', icon: ShoppingBag, label: 'Historique Ventes' },
      { to: '/commissions', icon: HandCoins, label: 'Commissions' },
      { to: '/agents', icon: UserPlus, label: 'Membres' },
      { to: '/settings', icon: Palette, label: 'Paramètres' },
    ];

    if (role === 'agent') return [
      ...common,
      { to: '/prospects', icon: UserPlus, label: 'Prospects' },
      { to: '/formulaire-distant', icon: Globe, label: 'Leads Distants' },
      { to: '/clients', icon: Users, label: 'Clients' },
      { to: '/sales', icon: ShoppingBag, label: 'Mes Ventes' },
      { to: '/commissions', icon: HandCoins, label: 'Mes Commissions' },
    ];

    return [
      ...common,
      { to: '/clients', icon: Users, label: 'Vue Clients' },
      { to: '/validation', icon: ClipboardCheck, label: 'Vue Validation' },
      { to: '/sales', icon: ShoppingBag, label: 'Registre Ventes' },
      { to: '/commissions', icon: HandCoins, label: 'Suivi Commissions' },
      { to: '/agents', icon: UserPlus, label: 'Membres' },
    ];
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar user={user} onLogout={() => store.logout()} onOpenProfile={() => {}} />
      <div className="flex flex-1 overflow-hidden">
        <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-slate-950 border-r border-slate-900 transition-all duration-300 flex flex-col p-4 gap-2 hidden md:flex`}>
          <div className="mb-4 px-4 mt-2">
             <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Menu Principal</p>
          </div>
          {getLinks(user.role).map(link => (
            <SidebarLink
              key={link.to}
              to={link.to}
              icon={link.icon}
              label={link.label}
              active={location.pathname === link.to}
            />
          ))}
          <div className="mt-auto pt-4 border-t border-slate-900">
             <button
              onClick={() => store.logout()}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-all font-bold group"
             >
              <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
              {isSidebarOpen && <span>Déconnexion</span>}
             </button>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
      <RoleSwitcher currentRole={user.role} />
    </div>
  );
};

export default function App() {
  const { currentUser, isInitialized } = useStore();
  const [showProfile, setShowProfile] = useState(false);

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <HashRouter>
      <Routes>
        <Route path="/formulaire" element={<PublicForm />} />
        {!currentUser ? (
          <Route path="/*" element={<Login />} />
        ) : (
          <Route path="/" element={<ProtectedLayout user={currentUser} />}>
            <Route index element={<Dashboard user={currentUser} />} />
            <Route path="prospects" element={currentUser.role === 'agent' ? <ProspectsPage user={currentUser} /> : <Navigate to="/" />} />
            <Route path="formulaire-distant" element={currentUser.role === 'agent' ? <RemoteFormPage user={currentUser} /> : <Navigate to="/" />} />
            <Route path="clients" element={<ClientsPage user={currentUser} />} />
            <Route path="validation" element={currentUser.role !== 'agent' ? <ValidationPage user={currentUser} /> : <Navigate to="/" />} />
            <Route path="sales" element={<SalesPage user={currentUser} />} />
            <Route path="commissions" element={<CommissionsPage user={currentUser} />} />
            <Route path="agents" element={currentUser.role !== 'agent' ? <AgentsPage user={currentUser} /> : <Navigate to="/" />} />
            <Route path="settings" element={currentUser.role === 'admin' ? <SettingsPage user={currentUser} /> : <Navigate to="/" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Route>
        )}
      </Routes>
    </HashRouter>
  );
}
