import type { DefaultToastOptions } from 'react-hot-toast';

export const toastConfig: DefaultToastOptions = {
  position: 'top-right',
  duration: 3000,
  style: {
    background: '#333',
    color: '#fff',
    borderRadius: '8px',
    padding: '12px 20px',
  },
  success: {
    iconTheme: {
      primary: '#4ade80',
      secondary: '#fff',
    },
  },
  error: {
    iconTheme: {
      primary: '#ff4444',
      secondary: '#fff',
    },
  },
};
