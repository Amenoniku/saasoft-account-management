import { computed, ref } from 'vue';

import type { Account } from '@/types/account';

import {
  isAccountValid,
  parseLabels,
  validateAccount,
} from '@/utils/validation';

// Ключ локального хранилища
const STORAGE_KEY = 'accounts';

/**
 * Композиция для управления состоянием учетных записей и операциями
 * @returns {Object} Методы и свойства для управления учетными записями
 */
export const useAccounts = () => {
  // Реактивный массив учетных записей
  const accounts = ref<Account[]>([]);

  // Состояние загрузки
  const loading = ref<boolean>(false);

  // Состояние ошибки
  const error = ref<Error | null>(null);

  /**
   * Устанавливает состояние ошибки
   * @param {Error | null} err - Ошибка для установки
   */
  const setError = (err: Error | null) => {
    error.value = err;
  };

  /**
   * Устанавливает состояние загрузки
   * @param {boolean} isLoading - Состояние загрузки
   */
  const setLoading = (isLoading: boolean) => {
    loading.value = isLoading;
  };

  /**
   * Загружает учетные записи из localStorage
   */
  const loadAccounts = () => {
    try {
      setLoading(true);
      setError(null);

      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        accounts.value = JSON.parse(saved);
      }
    } catch (err) {
      console.error(
        'Не удалось загрузить учетные записи из localStorage:',
        err,
      );
      setError(err instanceof Error ? err : new Error('Неизвестная ошибка'));
      accounts.value = [];
    } finally {
      setLoading(false);
    }
  };

  /**
   * Сохраняет учетные записи в localStorage
   */
  const saveAccounts = () => {
    try {
      setLoading(true);
      setError(null);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts.value));
    } catch (err) {
      console.error('Не удалось сохранить учетные записи в localStorage:', err);
      setError(err instanceof Error ? err : new Error('Неизвестная ошибка'));
    } finally {
      setLoading(false);
    }
  };

  /**
   * Добавляет новую учетную запись
   */
  const addAccount = () => {
    try {
      setLoading(true);
      setError(null);

      const newAccount: Account = {
        id: Date.now().toString(),
        isValid: false,
        label: '',
        labels: [],
        login: '',
        password: '',
        type: 'Локальная',
      };
      accounts.value.push(newAccount);
      saveAccounts();
    } catch (err) {
      console.error('Не удалось добавить учетную запись:', err);
      setError(err instanceof Error ? err : new Error('Неизвестная ошибка'));
    } finally {
      setLoading(false);
    }
  };

  /**
   * Удаляет учетную запись по ID
   * @param {string} id - ID учетной записи для удаления
   */
  const removeAccount = (id: string) => {
    try {
      setLoading(true);
      setError(null);

      const index = accounts.value.findIndex((account) => account.id === id);
      if (index !== -1) {
        accounts.value.splice(index, 1);
        saveAccounts();
      }
    } catch (err) {
      console.error('Не удалось удалить учетную запись:', err);
      setError(err instanceof Error ? err : new Error('Неизвестная ошибка'));
    } finally {
      setLoading(false);
    }
  };

  /**
   * Обновляет учетную запись с новыми данными
   * @param {string} id - ID учетной записи для обновления
   * @param {Partial<Account>} updates - Обновления для применения
   */
  const updateAccount = (id: string, updates: Partial<Account>) => {
    try {
      setLoading(true);
      setError(null);

      const account = accounts.value.find((acc) => acc.id === id);
      if (account) {
        // Применяем обновления
        Object.assign(account, updates);

        // Разбираем метки, если поле метки было обновлено
        if (updates.label !== undefined) {
          account.labels = parseLabels(updates.label);
        }

        // Очищаем пароль, если тип изменен на LDAP
        if (updates.type === 'LDAP') {
          account.password = null;
        }

        // Проверяем и обновляем статус валидности
        const errors = validateAccount(account);
        account.isValid = isAccountValid(errors);

        saveAccounts();
      }
    } catch (err) {
      console.error('Не удалось обновить учетную запись:', err);
      setError(err instanceof Error ? err : new Error('Неизвестная ошибка'));
    } finally {
      setLoading(false);
    }
  };

  /**
   * Получает все учетные записи
   */
  const getAllAccounts = computed(() => accounts.value);

  /**
   * Получает статистику по учетным записям
   */
  const getAccountStats = computed(() => {
    const allAccounts = accounts.value;
    return {
      ldap: allAccounts.filter((account) => account.type === 'LDAP').length,
      local: allAccounts.filter((account) => account.type === 'Локальная')
        .length,
      total: allAccounts.length,
      valid: allAccounts.filter((account) => account.isValid).length,
    };
  });

  // Инициализируем, загружая учетные записи
  loadAccounts();

  return {
    // Реактивные свойства
    accounts,
    // Методы
    addAccount,
    error,

    getAccountStats,
    // Вычисляемые свойства
    getAllAccounts,

    loadAccounts,
    loading,
    removeAccount,
    saveAccounts,
    setError,
    setLoading,
    updateAccount,
  };
};
