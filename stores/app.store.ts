import { create } from 'zustand';

interface AppState {
  isOnline: boolean;
  isAppReady: boolean;
  notificationCount: number;

  setOnline: (online: boolean) => void;
  setAppReady: (ready: boolean) => void;
  setNotificationCount: (count: number) => void;
  incrementNotifications: () => void;
  clearNotifications: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  isOnline: true,
  isAppReady: false,
  notificationCount: 0,

  setOnline: (online) => set({ isOnline: online }),
  setAppReady: (ready) => set({ isAppReady: ready }),
  setNotificationCount: (count) => set({ notificationCount: count }),
  incrementNotifications: () =>
    set((state) => ({ notificationCount: state.notificationCount + 1 })),
  clearNotifications: () => set({ notificationCount: 0 }),
}));
