import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ChatSession, UserSettings, APIKey } from '../types';

interface AppStore {
  apiKey: string;
  setApiKey: (key: string) => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  chatSessions: ChatSession[];
  addChatSession: (session: ChatSession) => void;
  updateChatSession: (id: string, session: ChatSession) => void;
  deleteChatSession: (id: string) => void;
  clearAllData: () => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      apiKey: '',
      setApiKey: (key: string) => set({ apiKey: key }),
      theme: 'dark',
      setTheme: (theme: 'dark' | 'light') => set({ theme }),
      chatSessions: [],
      addChatSession: (session: ChatSession) =>
        set((state) => ({
          chatSessions: [session, ...state.chatSessions],
        })),
      updateChatSession: (id: string, session: ChatSession) =>
        set((state) => ({
          chatSessions: state.chatSessions.map((s) =>
            s.id === id ? session : s
          ),
        })),
      deleteChatSession: (id: string) =>
        set((state) => ({
          chatSessions: state.chatSessions.filter((s) => s.id !== id),
        })),
      clearAllData: () => {
        set({
          apiKey: '',
          theme: 'dark',
          chatSessions: [],
        });
        localStorage.clear();
      },
    }),
    {
      name: 'aidevhub-store',
    }
  )
);
