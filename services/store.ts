
import { useState, useEffect } from 'react';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import { GoogleGenAI } from "@google/genai";
import { User, Prospect, Client, Sale, Commission, AppNotification, RemoteForm, UserRole } from '../types';
import { MOCK_USERS, MOCK_PROSPECTS, MOCK_CLIENTS, MOCK_SALES, MOCK_COMMISSIONS } from './mockData';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "aftras-crm.firebaseapp.com",
  projectId: "aftras-crm",
  storageBucket: "aftras-crm.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore();
const googleProvider = new firebase.auth.GoogleAuthProvider();

class DataStore {
  private currentUser: User | null = null;
  private users: User[] = [...MOCK_USERS];
  private prospects: Prospect[] = [...MOCK_PROSPECTS];
  private clients: Client[] = [...MOCK_CLIENTS];
  private sales: Sale[] = [...MOCK_SALES];
  private commissions: Commission[] = [...MOCK_COMMISSIONS];
  private remoteForms: RemoteForm[] = [];
  private notifications: AppNotification[] = [];
  private listeners: Set<() => void> = new Set();
  private initialized = false;
  private geminiInsight: string = "";
  private appLogo: string | null = localStorage.getItem('aftras_custom_logo');

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach(l => l());
  }

  // --- GETTERS ---
  getCurrentUser() { return this.currentUser; }
  getUsers() { return this.users; }
  getProspects() { return this.prospects; }
  getClients() { return this.clients; }
  getSales() { return this.sales; }
  getCommissions() { return this.commissions; }
  getRemoteForms() { return this.remoteForms; }
  getNotifications() { return this.notifications; }
  isInitialized() { return this.initialized; }
  getGeminiInsight() { return this.geminiInsight; }
  getAppLogo() { return this.appLogo; }

  // --- ACTIONS BRANDING ---
  setAppLogo(logoBase64: string | null) {
    this.appLogo = logoBase64;
    if (logoBase64) {
      localStorage.setItem('aftras_custom_logo', logoBase64);
    } else {
      localStorage.removeItem('aftras_custom_logo');
    }
    this.addNotification("Logo de l'application mis à jour", "success");
    this.notify();
  }

  // --- AI INSIGHTS ---
  async fetchGeminiInsight() {
    if (!this.currentUser) return;
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `En tant qu'assistant commercial stratégique pour Africa Trading Solutions, propose une phrase très courte (max 12 mots) de motivation ou de conseil tactique pour un utilisateur ayant le rôle de ${this.currentUser.role}.`,
      });
      this.geminiInsight = response.text || "";
      this.notify();
    } catch (error) {
      console.debug("Gemini Insight error:", error);
    }
  }

  // --- AUTH ---
  async loginWithGoogle() {
    try {
      const result = await auth.signInWithPopup(googleProvider);
      const email = result.user?.email;
      if (!email) throw new Error("Email manquant");

      const memberRef = db.collection('members').doc(email);
      const memberSnap = await memberRef.get();

      if (!memberSnap.exists || !memberSnap.data()?.active) {
        await auth.signOut();
        throw new Error("Accès refusé : Votre email n'est pas autorisé.");
      }

      const memberData = memberSnap.data()!;
      const userData: User = {
        uid: result.user!.uid,
        email: email,
        firstName: memberData.firstName || result.user!.displayName?.split(' ')[0] || "Membre",
        lastName: memberData.lastName || result.user!.displayName?.split(' ')[1] || "Aftras",
        role: memberData.role as UserRole,
        status: 'actif'
      };

      this.currentUser = userData;
      this.fetchGeminiInsight();
      this.notify();
    } catch (error) {
      console.error("Erreur connexion:", error);
      throw error;
    }
  }

  loginAsDemo(role: UserRole) {
    const mockUser = MOCK_USERS.find(u => u.role === role) || MOCK_USERS[0];
    this.currentUser = {
      ...mockUser,
      firstName: `Démo ${role.charAt(0).toUpperCase() + role.slice(1)}`
    };
    this.initialized = true;
    this.fetchGeminiInsight();
    this.notify();
  }

  async logout() {
    await auth.signOut();
    this.currentUser = null;
    this.geminiInsight = "";
    this.notify();
  }

  initAuthListener() {
    auth.onAuthStateChanged(async (fbUser) => {
      if (fbUser && !this.currentUser) {
        const userRef = db.collection('users').doc(fbUser.uid);
        const userSnap = await userRef.get();
        if (userSnap.exists) {
          this.currentUser = userSnap.data() as User;
          this.fetchGeminiInsight();
        }
      }
      this.initialized = true;
      this.notify();
    });
  }

  // --- ACTIONS CRM ---
  addNotification(msg: string, type: 'info' | 'success' | 'warning' = 'info') {
    this.notifications = [{ id: Math.random().toString(), message: msg, type, timestamp: new Date().toISOString() }, ...this.notifications];
    this.notify();
  }

  addProspect(data: Omit<Prospect, 'id' | 'status' | 'createdAt' | 'updatedAt'>) {
    const newProspect: Prospect = {
      ...data,
      id: Math.random().toString(36).substring(2, 11),
      status: 'en cours',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.prospects = [newProspect, ...this.prospects];
    this.addNotification(`Nouveau prospect ${data.firstName} ajouté`, 'success');
    this.notify();
  }

  confirmProspect(id: string) {
    const prospect = this.prospects.find(p => p.id === id);
    if (!prospect) return;

    this.prospects = this.prospects.map(p => 
      p.id === id ? { ...p, status: 'confirmé', updatedAt: new Date().toISOString() } : p
    );
    
    const newClient: Client = {
      ...prospect,
      id: `c_${prospect.id}_${Date.now()}`,
      assignedTo: prospect.agentId,
      status: 'nouveau',
      createdAt: new Date().toISOString()
    };
    this.clients = [newClient, ...this.clients];
    this.addNotification(`Prospect ${prospect.firstName} converti en client`, 'success');
    this.notify();
  }

  createSale(clientId: string, agentId: string, CA: number, MR: number) {
    const client = this.clients.find(c => c.id === clientId);
    const agent = this.users.find(u => u.uid === agentId);
    if (!client || !agent) return;

    const benefit = CA - MR;
    const commission = benefit * 0.15;

    const newSale: Sale = {
      id: Math.random().toString(36).substring(2, 11),
      clientId,
      clientName: `${client.firstName} ${client.lastName}`,
      agentId,
      agentName: `${agent.firstName} ${agent.lastName}`,
      CA,
      MR,
      benefit,
      commission,
      date: new Date().toISOString(),
      status: 'pending'
    };

    this.sales = [newSale, ...this.sales];
    this.addNotification("Vente soumise pour validation", "info");
    this.notify();
  }

  validateSale(saleId: string, validatedBy: string) {
    const sale = this.sales.find(s => s.id === saleId);
    if (!sale) return;

    this.sales = this.sales.map(s => 
      s.id === saleId ? { ...s, status: 'validated', validatedBy } : s
    );
    
    this.clients = this.clients.map(c => 
      c.id === sale.clientId ? { ...c, status: 'vente conclue' } : c
    );

    const newCommission: Commission = {
      id: `comm_${saleId}_${Date.now()}`,
      agentId: sale.agentId,
      saleId: saleId,
      amount: sale.commission,
      status: 'en_attente',
      date: new Date().toISOString()
    };
    this.commissions = [newCommission, ...this.commissions];
    this.addNotification(`Vente validée pour ${sale.clientName}`, 'success');
    this.notify();
  }

  submitRemoteForm(data: Omit<RemoteForm, 'id' | 'status' | 'createdAt'>) {
    const newForm: RemoteForm = {
      ...data,
      id: Math.random().toString(36).substring(2, 11),
      status: 'en_attente',
      createdAt: new Date().toISOString()
    };
    this.remoteForms = [newForm, ...this.remoteForms];
    this.addNotification(`Nouveau lead reçu de ${data.firstName}`, 'info');
    this.notify();
  }

  validateRemoteForm(id: string) {
    const form = this.remoteForms.find(f => f.id === id);
    if (!form) return;

    this.addProspect({
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
      location: form.location,
      productInterest: form.productInterest,
      comment: form.comment,
      agentId: form.agentId,
    });

    this.remoteForms = this.remoteForms.filter(f => f.id !== id);
    this.addNotification(`Lead distant validé pour ${form.firstName}`, 'success');
    this.notify();
  }

  deleteRemoteForm(id: string) {
    this.remoteForms = this.remoteForms.filter(f => f.id !== id);
    this.notify();
  }

  toggleCommissionStatus(id: string) {
    this.commissions = this.commissions.map(c => c.id === id ? { ...c, status: c.status === 'en_attente' ? 'payée' : 'en_attente' } : c);
    this.notify();
  }

  toggleUserStatus(uid: string) {
    this.users = this.users.map(u => u.uid === uid ? { ...u, status: u.status === 'actif' ? 'inactif' : 'actif' } : u);
    this.notify();
  }

  async whitelistMember(email: string, firstName: string, lastName: string, role: UserRole) {
    this.addNotification(`Membre ${email} (Rôle: ${role}) ajouté à la liste d'attente.`, 'success');
  }
}

export const store = new DataStore();
store.initAuthListener();

export function useStore() {
  const [data, setData] = useState({
    currentUser: store.getCurrentUser(),
    users: store.getUsers(),
    prospects: store.getProspects(),
    clients: store.getClients(),
    sales: store.getSales(),
    commissions: store.getCommissions(),
    remoteForms: store.getRemoteForms(),
    notifications: store.getNotifications(),
    isInitialized: store.isInitialized(),
    geminiInsight: store.getGeminiInsight(),
    appLogo: store.getAppLogo()
  });

  useEffect(() => {
    return store.subscribe(() => {
      setData({
        currentUser: store.getCurrentUser(),
        users: store.getUsers(),
        prospects: store.getProspects(),
        clients: store.getClients(),
        sales: store.getSales(),
        commissions: store.getCommissions(),
        remoteForms: store.getRemoteForms(),
        notifications: store.getNotifications(),
        isInitialized: store.isInitialized(),
        geminiInsight: store.getGeminiInsight(),
        appLogo: store.getAppLogo()
      });
    });
  }, []);

  return data;
}
