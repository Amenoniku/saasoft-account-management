export interface AccountLabel {
  text: string;
}

export type AccountType = "LDAP" | "Локальная";

export interface Account {
  id: string;
  label: string; // Строковое представление меток
  labels: AccountLabel[]; // Массив объектов для хранения
  type: AccountType;
  login: string;
  password: string | null;
  isValid: boolean;
}

export interface AccountFormData {
  label: string;
  type: AccountType;
  login: string;
  password: string;
}
