import { create } from 'zustand';
export type User = {
  id: number;
  username: string;
  role: 'user' | 'admin';
};

type State = {
  user: User | null;
  ready: boolean;
  setUser: (user: User | null) => void;
};

export const useUser = create<State>((set) => ({
  user: null,
  ready: false,
  setUser: (user) => set({ user, ready: true }),
}));
