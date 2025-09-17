<template>
  <v-app>
    <error-boundary @error="handleError">
      <loading-spinner :loading="loading" message="Сохранение данных..." />

      <v-main>
        <v-container fluid class="pa-6">
          <!-- Заголовок -->
          <v-row>
            <v-col cols="12">
              <v-card class="mb-6">
                <v-card-title class="text-h4 font-weight-bold">
                  Управление учетными записями
                </v-card-title>
              </v-card>
            </v-col>
          </v-row>

          <!-- Таблица учетных записей -->
          <v-row v-if="accounts.length > 0">
            <v-col cols="12">
              <accounts-table
                :accounts="accounts"
                @add="addNewAccount"
                @remove="removeAccount"
                @update="updateAccount"
              />
            </v-col>
          </v-row>

          <!-- Сообщение об отсутствии записей -->
          <v-row v-else>
            <v-col cols="12">
              <v-card class="text-center pa-12">
                <v-icon size="120" color="grey-lighten-1" class="mb-4">
                  mdi-account-multiple-outline
                </v-icon>
                <h2 class="text-h5 mb-4">Нет учетных записей</h2>
                <p class="text-body-1 text-grey mb-6">
                  Создайте первую учетную запись для начала работы
                </p>
                <v-btn
                  color="primary"
                  size="large"
                  prepend-icon="mdi-plus"
                  @click="addNewAccount"
                >
                  Добавить первую учетную запись
                </v-btn>
              </v-card>
            </v-col>
          </v-row>

          <!-- Статистика -->
          <v-row v-if="accounts.length > 0">
            <v-col cols="12">
              <account-stats :stats="accountStats" />
            </v-col>
          </v-row>
        </v-container>
      </v-main>
    </error-boundary>
  </v-app>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import type { Account } from '@/types/account';

// Импорт компонента AccountStats
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import AccountStats from '@/components/accounts/AccountStats.vue';
import AccountsTable from '@/components/AccountsTable.vue';
import ErrorBoundary from '@/components/ErrorBoundary.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import { useAccountsStore } from '@/stores/accounts';

/**
 * Представление управления учетными записями
 * Это основное представление для управления учетными записями пользователей
 */

const accountsStore = useAccountsStore();

/**
 * Реактивный массив всех учетных записей
 * @type {import('vue').ComputedRef<Account[]>}
 */
const accounts = computed(() => accountsStore.getAllAccounts);

/**
 * Состояние загрузки
 * @type {import('vue').ComputedRef<boolean>}
 */
const loading = computed(() => accountsStore.loading);

/**
 * Реактивная статистика учетных записей
 * @type {import('vue').ComputedRef<{total: number, valid: number, ldap: number, local: number}>}
 */
const accountStats = computed(() => accountsStore.getAccountStats);

/**
 * Добавляет новую учетную запись в список
 * @returns {void}
 */
const addNewAccount = () => {
  accountsStore.addAccount();
};

/**
 * Удаляет учетную запись по ID
 * @param {string} id - ID учетной записи для удаления
 * @returns {void}
 */
const removeAccount = (id: string) => {
  accountsStore.removeAccount(id);
};

/**
 * Обновляет учетную запись с новыми данными
 * @param {Account} account - Учетная запись для обновления
 * @returns {void}
 */
const updateAccount = (account: Account) => {
  accountsStore.updateAccount(account.id, account);
};

/**
 * Обрабатывает ошибки от границы ошибок
 * @param {Error} error - Произошедшая ошибка
 * @returns {void}
 */
const handleError = (error: Error) => {
  console.error('Ошибка в представлении управления учетными записями:', error);
  // В реальном приложении вы можете показать уведомление или записать в сервис
};
</script>

<style scoped>
/**
 * Стилизация основного контента с градиентным фоном
 */
.v-main {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
</style>
