import type { Account, AccountValidationErrors } from '@/types/account';

/**
 * Проверяет учетную запись и возвращает ошибки валидации
 * @param {Account} account - Учетная запись для проверки
 * @returns {AccountValidationErrors} Объект, содержащий ошибки валидации
 */
export const validateAccount = (account: Account): AccountValidationErrors => {
  const errors: AccountValidationErrors = {
    label: [],
    login: [],
    password: [],
  };

  // Проверка логина
  if (!account.login.trim()) {
    errors.login.push('Логин обязателен');
  }

  if (account.login.length > 100) {
    errors.login.push('Логин не должен превышать 100 символов');
  }

  // Проверка пароля для локальных учетных записей
  if (account.type === 'Локальная') {
    if (!account.password || account.password === '') {
      errors.password.push('Пароль обязателен для локального типа');
    } else if (account.password.length > 100) {
      errors.password.push('Пароль не должен превышать 100 символов');
    }
  }

  // Проверка метки
  if (account.label.length > 50) {
    errors.label.push('Метка не должна превышать 50 символов');
  }

  return errors;
};

/**
 * Проверяет, есть ли ошибки валидации в учетной записи
 * @param {AccountValidationErrors} errors - Объект ошибок валидации
 * @returns {boolean} true, если ошибок нет, false в противном случае
 */
export const isAccountValid = (errors: AccountValidationErrors): boolean =>
  errors.login.length === 0 &&
  errors.password.length === 0 &&
  errors.label.length === 0;

/**
 * Преобразует строку меток в массив объектов меток
 * @param {string} labelString - Строка меток, разделенных точкой с запятой
 * @returns {AccountLabel[]} Массив объектов меток
 */
export const parseLabels = (labelString: string) => {
  if (!labelString.trim()) {
    return [];
  }
  return labelString.split(';').map((label) => ({ text: label.trim() }));
};

/**
 * Форматирует ошибки валидации для отображения
 * @param {AccountValidationErrors} errors - Объект ошибок валидации
 * @returns {string[]} Массив отформатированных сообщений об ошибках
 */
export const formatValidationErrors = (
  errors: AccountValidationErrors,
): string[] => {
  const messages: string[] = [];

  errors.login.forEach((error) => messages.push(`Логин: ${error}`));
  errors.password.forEach((error) => messages.push(`Пароль: ${error}`));
  errors.label.forEach((error) => messages.push(`Метка: ${error}`));

  return messages;
};
