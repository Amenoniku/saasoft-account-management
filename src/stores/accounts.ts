import { defineStore } from 'pinia';

import type { Account } from '@/types/account';

import { useAccounts } from '@/composables/useAccounts';

/**
 * Хранилище Pinia для управления учетными записями
 * Это хранилище действует как обертка вокруг композиции useAccounts
 */
export const useAccountsStore = defineStore('accounts', () => {
  // Используем композицию учетных записей
  const accountsComposable = useAccounts();

  /**
   * Добавляет новую учетную запись
   */
  const addAccount = () => {
    accountsComposable.addAccount();
  };

  /**
   * Удаляет учетную запись по ID
   * @param {string} id - ID учетной записи для удаления
   */
  const removeAccount = (id: string) => {
    accountsComposable.removeAccount(id);
  };

  /**
   * Обновляет учетную запись с новыми данными
   * @param {string} id - ID учетной записи для обновления
   * @param {Partial<Account>} updates - Обновления для применения
   */
  const updateAccount = (id: string, updates: Partial<Account>) => {
    accountsComposable.updateAccount(id, updates);
  };

  return {
    accounts: accountsComposable.accounts,
    addAccount,
    error: accountsComposable.error,
    getAccountStats: accountsComposable.getAccountStats,
    getAllAccounts: accountsComposable.getAllAccounts,

    loading: accountsComposable.loading,
    removeAccount,
    setError: accountsComposable.setError,
    setLoading: accountsComposable.setLoading,
    updateAccount,
  };
});
