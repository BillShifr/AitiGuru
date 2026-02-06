import { create } from 'zustand';

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
  timestamp: number;
}

interface NotificationsState {
  notificationsEnabled: boolean;
  notifications: Notification[];
  toggleNotifications: () => void;
  addNotification: (message: string, type: 'success' | 'error' | 'info') => void;
  clearNotifications: () => void;
  removeNotification: (id: string) => void;
}

const loadNotifications = (): Notification[] => {
  try {
    const stored = localStorage.getItem('notifications');
    if (!stored) return [];
    return JSON.parse(stored);
  } catch {
    return [];
  }
};

const saveNotifications = (notifications: Notification[]) => {
  try {
    localStorage.setItem('notifications', JSON.stringify(notifications));
  } catch {
    // Ignore storage errors
  }
};

const loadNotificationsEnabled = (): boolean => {
  try {
    const stored = localStorage.getItem('notificationsEnabled');
    if (stored === null) return true;
    return stored === 'true';
  } catch {
    return true;
  }
};

const saveNotificationsEnabled = (enabled: boolean) => {
  try {
    localStorage.setItem('notificationsEnabled', enabled.toString());
  } catch {
    // Ignore storage errors
  }
};

const initialNotifications = loadNotifications();
const initialEnabled = loadNotificationsEnabled();

export const useNotificationsStore = create<NotificationsState>((set) => ({
  notificationsEnabled: initialEnabled,
  notifications: initialNotifications,
  toggleNotifications: () => {
    set((state) => {
      const newEnabled = !state.notificationsEnabled;
      saveNotificationsEnabled(newEnabled);
      return { notificationsEnabled: newEnabled };
    });
  },
  addNotification: (message: string, type: 'success' | 'error' | 'info') => {
    const notification: Notification = {
      id: `notif_${Date.now()}_${Math.random()}`,
      message,
      type,
      timestamp: Date.now(),
    };
    set((state) => {
      const newNotifications = [notification, ...state.notifications].slice(0, 100);
      saveNotifications(newNotifications);
      return { notifications: newNotifications };
    });
  },
  clearNotifications: () => {
    saveNotifications([]);
    set({ notifications: [] });
  },
  removeNotification: (id: string) => {
    set((state) => {
      const newNotifications = state.notifications.filter((n) => n.id !== id);
      saveNotifications(newNotifications);
      return { notifications: newNotifications };
    });
  },
}));
