import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { authAPI } from '../api';
import { useAuthStore } from '../store';
import toast from 'react-hot-toast';
import type { LoginCredentials } from '../types';
import { getErrorMessage } from '../utils';
import { SESSION_EXPIRES_MINS } from '../constants';

export const useLoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(() => {
    const savedRememberMe = localStorage.getItem('rememberMe');
    if (savedRememberMe !== null) {
      return savedRememberMe === 'true';
    }
    const hasLocalStorageToken = !!localStorage.getItem('token');
    return hasLocalStorageToken;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login, checkLocalAuth } = useAuthStore();

  const handleRememberMeChange = (checked: boolean) => {
    setRememberMe(checked);
    if (checked) {
      localStorage.setItem('rememberMe', 'true');
    } else {
      localStorage.removeItem('rememberMe');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError(t('auth.allFieldsRequired'));
      return;
    }

    setLoading(true);

    try {
      const username = email.trim();
      const userPassword = password.trim();

      const localUser = checkLocalAuth(username, userPassword);
      if (localUser) {
        login(localUser, rememberMe);
        toast.success(t('auth.loginSuccess'));
        navigate('/products');
        return;
      }

      const credentials: LoginCredentials = {
        username: username,
        password: userPassword,
      };

      if (rememberMe) {
        credentials.expiresInMins = SESSION_EXPIRES_MINS;
      }

      const response = await authAPI.login(credentials);
      login(response, rememberMe);
      toast.success(t('auth.loginSuccess'));
      navigate('/products');
    } catch (err: unknown) {
      const errorMessage = getErrorMessage(err, t('auth.invalidCredentials'));
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    rememberMe,
    setRememberMe: handleRememberMeChange,
    loading,
    error,
    handleSubmit,
  };
};
