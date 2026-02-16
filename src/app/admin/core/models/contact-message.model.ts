export interface ContactMessage {
  id: string;
  nom: string;
  societe?: string;
  telephone: string;
  email: string;
  typeAssurance: string;
  message: string;
  status: 'nouveau' | 'en_cours' | 'traite' | 'archive';
  priority: 'basse' | 'normale' | 'haute' | 'urgente';
  createdAt: Date;
  updatedAt?: Date;
  assignedTo?: string;
  notes?: string;
}

export interface AuditRequest {
  id: string;
  nom: string;
  prenom: string;
  societe: string;
  telephone: string;
  email: string;
  secteurActivite: string;
  nombreEmployes?: number;
  typeAssurance: string[];
  messageComplementaire?: string;
  status: 'nouveau' | 'en_cours' | 'traite' | 'archive';
  priority: 'basse' | 'normale' | 'haute' | 'urgente';
  createdAt: Date;
  updatedAt?: Date;
  assignedTo?: string;
  notes?: string;
}