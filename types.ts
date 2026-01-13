
export type UserRole = 'admin' | 'agent' | 'superviseur';
export type UserStatus = 'actif' | 'inactif';
export type ProspectStatus = 'en cours' | 'confirmé';
export type ClientStatus = 'nouveau' | 'en suivi' | 'vente conclue';
export type CommissionStatus = 'en_attente' | 'payée';

export interface User {
  uid: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}

export interface Prospect {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  location: string;
  productInterest: string;
  comment: string;
  agentId: string;
  status: ProspectStatus;
  createdAt: string;
  updatedAt: string;
}

export interface RemoteForm {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  location: string;
  productInterest: string;
  comment: string;
  agentId: string;
  status: 'en_attente';
  createdAt: string;
}

export interface Client {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  location: string;
  productInterest: string;
  comment: string;
  agentId: string;
  assignedTo: string;
  status: ClientStatus;
  createdAt: string;
}

export interface Sale {
  id: string;
  clientId: string;
  clientName: string;
  agentId: string;
  agentName: string;
  CA: number;
  MR: number;
  benefit: number;
  commission: number;
  date: string;
  validatedBy?: string;
  status: 'pending' | 'validated' | 'rejected';
}

export interface Commission {
  id: string;
  agentId: string;
  saleId: string;
  amount: number;
  status: CommissionStatus;
  date: string;
}

export interface AppNotification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  timestamp: string;
}
