export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  pageReference?: number | string;
  timestamp: Date;
}

















