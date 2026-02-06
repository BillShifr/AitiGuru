import type { AxiosErrorResponse } from '../types';

export const getErrorMessage = (
  err: unknown,
  defaultMessage: string = 'Произошла ошибка'
): string => {
  const axiosError = err as AxiosErrorResponse;

  if (axiosError?.response) {
    const status = axiosError.response.status;
    const message = axiosError.response.data?.message;

    if (status === 400) {
      return message || 'Неверный формат данных. Проверьте введенные данные.';
    }
    if (status === 401) {
      return message || 'Неверный логин или пароль';
    }
    return message || `Ошибка сервера: ${status}`;
  }

  return axiosError?.message || defaultMessage;
};
