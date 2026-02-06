import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { authAPI } from '../api';
import { useAuthStore } from '../store';
import toast from 'react-hot-toast';
import type { UserData } from '../types';
import { validateEmail, validatePassword, getErrorMessage } from '../utils';

interface RegisterData {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export const useRegisterForm = (onSuccess: () => void) => {
  const { t } = useTranslation();
  const [registerData, setRegisterData] = useState<RegisterData>({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: '',
  });
  const [registerLoading, setRegisterLoading] = useState(false);
  const [registerError, setRegisterError] = useState('');

  const { registerLocalUser } = useAuthStore();

  const handleRegisterChange = (field: keyof RegisterData, value: string) => {
    setRegisterData((prev) => ({ ...prev, [field]: value }));
  };

  const handleRegisterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setRegisterError('');

    if (
      !registerData.username ||
      !registerData.email ||
      !registerData.password ||
      !registerData.firstName ||
      !registerData.lastName
    ) {
      setRegisterError(t('auth.allFieldsRequired'));
      return;
    }

    if (!validateEmail(registerData.email)) {
      setRegisterError(t('auth.invalidCredentials'));
      return;
    }

    if (!validatePassword(registerData.password)) {
      setRegisterError(t('auth.invalidCredentials'));
      return;
    }

    setRegisterLoading(true);

    try {
      const response = await authAPI.register({
        username: registerData.username.trim(),
        email: registerData.email.trim(),
        password: registerData.password.trim(),
        firstName: registerData.firstName.trim(),
        lastName: registerData.lastName.trim(),
        age: 25,
      });

      registerLocalUser(
        registerData.username,
        registerData.password,
        response as unknown as UserData
      );
      toast.success(t('auth.registerSuccess'));
      onSuccess();
    } catch (err: unknown) {
      const errorMessage = getErrorMessage(err, t('auth.registerError'));
      setRegisterError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setRegisterLoading(false);
    }
  };

  return {
    registerData,
    registerLoading,
    registerError,
    handleRegisterChange,
    handleRegisterSubmit,
  };
};
