export interface ContactForm {
  nom: string;
  societe?: string;
  telephone: string;
  email: string;
  typeAssurance: string;
  message: string;
}

export interface AuditForm {
  nom: string;
  prenom: string;
  societe: string;
  telephone: string;
  email: string;
  secteurActivite: string;
  nombreEmployes?: number;
  typeAssurance: string[];
  messageComplementaire?: string;
}
