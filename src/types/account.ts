/**
 * Представляет сущность учетной записи
 * @typedef {Object} Account
 * @property {string} id - Уникальный идентификатор учетной записи
 * @property {boolean} isValid - Статус валидации учетной записи
 * @property {string} label - Строковое представление меток (разделенных точкой с запятой)
 * @property {AccountLabel[]} labels - Массив объектов меток
 * @property {string} login - Логин/имя пользователя для учетной записи
 * @property {null | string} password - Пароль для локальных учетных записей, null для LDAP
 * @property {AccountType} type - Тип учетной записи (LDAP или Локальная)
 */
export interface Account {
  id: string;
  isValid: boolean;
  label: string;
  labels: AccountLabel[];
  login: string;
  password: null | string;
  type: AccountType;
}

/**
 * Представляет структуру данных формы для учетной записи
 * @typedef {Object} AccountFormData
 * @property {string} label - Строковое представление меток
 * @property {string} login - Логин/имя пользователя
 * @property {string} password - Пароль (пустая строка для LDAP)
 * @property {AccountType} type - Тип учетной записи
 */
export interface AccountFormData {
  label: string;
  login: string;
  password: string;
  type: AccountType;
}

/**
 * Представляет метку, связанную с учетной записью
 * @typedef {Object} AccountLabel
 * @property {string} text - Текстовое содержимое метки
 */
export interface AccountLabel {
  text: string;
}

/**
 * Перечисление, представляющее тип учетной записи
 * @enum {string}
 */
export type AccountType = 'LDAP' | 'Локальная';

/**
 * Представляет ошибки валидации для учетной записи
 * @typedef {Object} AccountValidationErrors
 * @property {string[]} login - Ошибки валидации логина
 * @property {string[]} password - Ошибки валидации пароля
 * @property {string[]} label - Ошибки валидации метки
 */
export interface AccountValidationErrors {
  label: string[];
  login: string[];
  password: string[];
}
