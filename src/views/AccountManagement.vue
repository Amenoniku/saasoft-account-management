<template>
  <v-app>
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
            <AccountsTable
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
              <v-btn color="primary" size="large" prepend-icon="mdi-plus" @click="addNewAccount">
                Добавить первую учетную запись
              </v-btn>
            </v-card>
          </v-col>
        </v-row>

        <!-- Статистика -->
        <v-row v-if="accounts.length > 0">
          <v-col cols="12">
            <v-card>
              <v-card-title>
                <v-icon class="mr-2">mdi-chart-bar</v-icon>
                Статистика
              </v-card-title>
              <v-card-text>
                <v-row>
                  <v-col cols="12" sm="6" md="3">
                    <v-card variant="outlined" class="text-center pa-4">
                      <div class="text-h4 font-weight-bold text-primary mb-2">
                        {{ accounts.length }}
                      </div>
                      <div class="text-body-2 text-grey">Всего записей</div>
                    </v-card>
                  </v-col>
                  <v-col cols="12" sm="6" md="3">
                    <v-card variant="outlined" class="text-center pa-4">
                      <div class="text-h4 font-weight-bold text-success mb-2">
                        {{ validAccountsCount }}
                      </div>
                      <div class="text-body-2 text-grey">Валидных записей</div>
                    </v-card>
                  </v-col>
                  <v-col cols="12" sm="6" md="3">
                    <v-card variant="outlined" class="text-center pa-4">
                      <div class="text-h4 font-weight-bold text-info mb-2">
                        {{ ldapAccountsCount }}
                      </div>
                      <div class="text-body-2 text-grey">LDAP записей</div>
                    </v-card>
                  </v-col>
                  <v-col cols="12" sm="6" md="3">
                    <v-card variant="outlined" class="text-center pa-4">
                      <div class="text-h4 font-weight-bold text-warning mb-2">
                        {{ localAccountsCount }}
                      </div>
                      <div class="text-body-2 text-grey">Локальных записей</div>
                    </v-card>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useAccountsStore } from "@/stores/accounts";
import AccountsTable from "@/components/AccountsTable.vue";
import type { Account } from "@/types/account";

const accountsStore = useAccountsStore();

// Получение всех учетных записей
const accounts = computed(() => accountsStore.getAllAccounts);

// Статистика
const validAccountsCount = computed(
  () => accounts.value.filter((account) => account.isValid).length
);

const ldapAccountsCount = computed(
  () => accounts.value.filter((account) => account.type === "LDAP").length
);

const localAccountsCount = computed(
  () => accounts.value.filter((account) => account.type === "Локальная").length
);

// Добавление новой учетной записи
const addNewAccount = () => {
  accountsStore.addAccount();
};

// Удаление учетной записи
const removeAccount = (id: string) => {
  accountsStore.removeAccount(id);
};

// Обновление учетной записи
const updateAccount = (account: Account) => {
  accountsStore.updateAccount(account.id, account);
};
</script>

<style scoped>
.v-main {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}
</style>
