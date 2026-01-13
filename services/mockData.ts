
import { User, Prospect, Client, Sale, Commission } from '../types';

export const MOCK_USERS: User[] = [
  { uid: 'u1', firstName: 'Jean', lastName: 'Admin', email: 'admin@test.com', role: 'admin', status: 'actif' },
  { uid: 'u2', firstName: 'Alice', lastName: 'Agent', email: 'agent@test.com', role: 'agent', status: 'actif' },
  { uid: 'u3', firstName: 'Marc', lastName: 'Super', email: 'super@test.com', role: 'superviseur', status: 'actif' },
];

export const MOCK_PROSPECTS: Prospect[] = [
  { 
    id: 'p1', 
    firstName: 'Thomas', 
    lastName: 'Petit', 
    phone: '0612345678', 
    email: 'thomas@example.com', 
    location: 'Paris', 
    productInterest: 'Logiciel CRM', 
    comment: 'Très intéressé par la version Pro', 
    agentId: 'u2', 
    status: 'en cours', 
    createdAt: new Date(Date.now() - 86400000).toISOString(), 
    updatedAt: new Date().toISOString() 
  },
  { 
    id: 'p2', 
    firstName: 'Sophie', 
    lastName: 'Durant', 
    phone: '0788990011', 
    email: 'sophie@web.fr', 
    location: 'Lyon', 
    productInterest: 'Formation Sales', 
    comment: 'Rappel prévu lundi', 
    agentId: 'u2', 
    status: 'en cours', 
    createdAt: new Date(Date.now() - 172800000).toISOString(), 
    updatedAt: new Date().toISOString() 
  },
];

export const MOCK_CLIENTS: Client[] = [
  {
    id: 'c1',
    firstName: 'Robert',
    lastName: 'Martin',
    // Added missing properties to match Client interface
    phone: '0601020304',
    email: 'robert.martin@example.com',
    location: 'Bordeaux',
    productInterest: 'Logiciel CRM',
    comment: 'Converti depuis prospect',
    agentId: 'u2',
    assignedTo: 'u2',
    status: 'nouveau',
    createdAt: new Date(Date.now() - 500000000).toISOString()
  }
];

export const MOCK_SALES: Sale[] = [
  {
    id: 's1',
    clientId: 'c1',
    clientName: 'Robert Martin',
    agentId: 'u2',
    agentName: 'Alice Agent',
    CA: 12000,
    MR: 8000,
    benefit: 4000,
    commission: 400,
    date: new Date(Date.now() - 200000000).toISOString(),
    status: 'pending'
  }
];

export const MOCK_COMMISSIONS: Commission[] = [
  {
    id: 'com1',
    agentId: 'u2',
    saleId: 's_old',
    amount: 250,
    status: 'payée',
    date: new Date(Date.now() - 1000000000).toISOString()
  }
];