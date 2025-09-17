import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { Account, AccountType, AccountLabel } from "@/types/account";

export const useAccountsStore = defineStore("accounts", () => {
  const accounts = ref<Account[]>([]);

  // Загрузка данных из localStorage при инициализации
  const loadAccounts = () => {
    const saved = localStorage.getItem("accounts");
    if (saved) {
      accounts.value = JSON.parse(saved);
    }
  };

  // Сохранение данных в localStorage
  const saveAccounts = () => {
    localStorage.setItem("accounts", JSON.stringify(accounts.value));
  };

  // Преобразование строки меток в массив объектов
  const parseLabels = (labelString: string): AccountLabel[] => {
    if (!labelString.trim()) return [];
    return labelString.split(";").map((label) => ({ text: label.trim() }));
  };

  // Валидация учетной записи
  const validateAccount = (account: Account): boolean => {
    // Логин обязателен и максимум 100 символов
    if (!account.login.trim() || account.login.length > 100) {
      return false;
    }

    // Для локального типа пароль обязателен и максимум 100 символов
    if (account.type === "Локальная") {
      if (!account.password || account.password.length > 100) {
        return false;
      }
    }

    // Метка максимум 50 символов
    if (account.label.length > 50) {
      return false;
    }

    return true;
  };

  // Добавление новой учетной записи
  const addAccount = () => {
    const newAccount: Account = {
      id: Date.now().toString(),
      label: "",
      labels: [],
      type: "Локальная",
      login: "",
      password: "",
      isValid: false,
    };
    accounts.value.push(newAccount);
    saveAccounts();
  };

  // Удаление учетной записи
  const removeAccount = (id: string) => {
    const index = accounts.value.findIndex((account) => account.id === id);
    if (index !== -1) {
      accounts.value.splice(index, 1);
      saveAccounts();
    }
  };

  // Обновление учетной записи
  const updateAccount = (id: string, updates: Partial<Account>) => {
    const account = accounts.value.find((acc) => acc.id === id);
    if (account) {
      Object.assign(account, updates);

      // Обновляем массив меток при изменении строки меток
      if (updates.label !== undefined) {
        account.labels = parseLabels(updates.label);
      }

      // Если тип записи изменился на LDAP, обнуляем пароль
      if (updates.type === "LDAP") {
        account.password = null;
      }

      // Валидируем и обновляем статус
      account.isValid = validateAccount(account);

      saveAccounts();
    }
  };

  // Получение всех учетных записей
  const getAllAccounts = computed(() => accounts.value);

  // Инициализация store
  loadAccounts();

  return {
    accounts,
    addAccount,
    removeAccount,
    updateAccount,
    getAllAccounts,
    validateAccount,
  };
});
