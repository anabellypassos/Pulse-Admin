// src/store/useAuthStore.ts
import { create } from 'zustand';

interface User {
  name: string;
  role: 'admin' | 'editor' | 'viewer';
}

interface AuthState {
  user: User | null;
  setUser: (user: User | null) => void;
  isAdmin: () => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: { name: "Ana Silva", role: "admin" }, // Mock inicial
  setUser: (user) => set({ user }),
  isAdmin: () => get().user?.role === 'admin',
}));