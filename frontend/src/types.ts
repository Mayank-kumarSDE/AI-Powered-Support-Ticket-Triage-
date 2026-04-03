export interface Ticket {
  id?: number;
  text: string;
  category: string;
  isUrgent: boolean;
  priority: string;
  confidence: number;
  signals: string[];
  createdAt?: string;
}
