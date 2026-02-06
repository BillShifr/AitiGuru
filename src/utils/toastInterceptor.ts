import toast from 'react-hot-toast';
import { useNotificationsStore } from '../store/notificationsStore';

export const initializeToastInterceptor = () => {
  const originalSuccess = toast.success;
  const originalError = toast.error;
  const originalCustom = toast.custom;

  toast.success = ((message: string, options?: Parameters<typeof toast.success>[1]) => {
    const store = useNotificationsStore.getState();
    if (store.notificationsEnabled) {
      store.addNotification(message, 'success');
      return originalSuccess(message, options);
    }
    return '';
  }) as typeof toast.success;

  toast.error = ((message: string, options?: Parameters<typeof toast.error>[1]) => {
    const store = useNotificationsStore.getState();
    if (store.notificationsEnabled) {
      store.addNotification(message, 'error');
      return originalError(message, options);
    }
    return '';
  }) as typeof toast.error;

  toast.custom = ((message, options) => {
    const store = useNotificationsStore.getState();
    if (store.notificationsEnabled) {
      if (typeof message === 'string') {
        store.addNotification(message, 'info');
      }
      return originalCustom(message, options);
    }
    return '';
  }) as typeof toast.custom;
};
