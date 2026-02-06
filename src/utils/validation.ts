export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateRequired = (value: string): string | null => {
  return value.trim().length > 0 ? null : 'Поле обязательно для заполнения';
};

export const validatePrice = (price: string): string | null => {
  const numPrice = parseFloat(price);
  if (isNaN(numPrice)) return 'Введите корректное число';
  if (numPrice <= 0) return 'Цена должна быть больше 0';
  return null;
};

export const validatePassword = (password: string, minLength: number = 6): boolean => {
  return password.length >= minLength;
};
