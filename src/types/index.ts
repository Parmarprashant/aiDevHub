export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: number;
  updatedAt: number;
}

export interface CodeReviewRequest {
  code: string;
  language: string;
}

export interface CodeReviewResponse {
  bugs: string[];
  optimizations: string[];
  complexity: string;
  suggestions: string[];
}

export interface READMEInput {
  projectName: string;
  description: string;
  features: string[];
  technologies: string[];
  installation: string;
  usage: string;
  author: string;
  license: string;
}

export interface APIKey {
  provider: 'gemini' | 'openai';
  key: string;
}

export interface UserSettings {
  apiKey: APIKey;
  theme: 'dark' | 'light';
  clearHistory?: boolean;
}
