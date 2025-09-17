<template>
  <v-card class="accounts-table" flat>
    <v-card-title class="d-flex align-center justify-space-between pa-4">
      <span class="text-h5">Список учетных записей</span>
      <v-btn color="primary" prepend-icon="mdi-plus" @click="$emit('add')">
        Добавить учетную запись
      </v-btn>
    </v-card-title>

    <v-card-text class="pa-0">
      <!-- Подсказка для поля метка -->
      <v-alert type="info" variant="tonal" class="ma-4" :closable="false">
        <template #prepend>
          <v-icon>mdi-information</v-icon>
        </template>
        <div>
          <p class="mb-1"><strong>Подсказка для поля 'Метка':</strong></p>
          <p class="mb-1">Поле "Метка" является необязательным. Максимум 50 символов.</p>
          <p class="mb-1">Введите текстовые метки, разделяя их знаком точка с запятой (;).</p>
          <p class="mb-0">Пример: "администратор; активный; главный"</p>
        </div>
      </v-alert>

      <!-- Таблица учетных записей -->
      <v-data-table
        :headers="headers"
        :items="accounts"
        :items-per-page="20"
        class="elevation-0"
        item-key="id"
        density="comfortable"
        fixed-header
        height="calc(100vh - 300px)"
      >
        <!-- Метка -->
        <template #item.label="{ item }">
          <v-text-field
            v-model="item.label"
            variant="outlined"
            density="compact"
            placeholder="Введите метки через ;"
            :maxlength="50"
            counter
            @blur="updateAccount(item)"
            hide-details
            class="min-width-200"
          />
        </template>

        <!-- Тип записи -->
        <template #item.type="{ item }">
          <v-select
            v-model="item.type"
            :items="accountTypes"
            variant="outlined"
            density="compact"
            @update:model-value="updateAccount(item)"
            hide-details
            class="min-width-150"
          />
        </template>

        <!-- Логин -->
        <template #item.login="{ item }">
          <v-text-field
            v-model="item.login"
            variant="outlined"
            density="compact"
            placeholder="Введите логин"
            :maxlength="100"
            counter
            @blur="updateAccount(item)"
            hide-details
            :error="!item.isValid && !item.login.trim()"
            class="min-width-200"
          />
        </template>

        <!-- Пароль -->
        <template #item.password="{ item }">
          <v-text-field
            v-if="item.type === 'Локальная'"
            v-model="item.password"
            type="password"
            variant="outlined"
            density="compact"
            placeholder="Введите пароль"
            :maxlength="100"
            counter
            @blur="updateAccount(item)"
            hide-details
            :error="!item.isValid && item.type === 'Локальная' && !item.password"
            class="min-width-200"
          />
          <span v-else class="text-grey">—</span>
        </template>

        <!-- Статус -->
        <template #item.isValid="{ item }">
          <v-chip
            :color="item.isValid ? 'success' : 'error'"
            :text="item.isValid ? 'Валидна' : 'Ошибки'"
            size="small"
          />
        </template>

        <!-- Действия -->
        <template #item.actions="{ item }">
          <v-btn
            icon="mdi-delete"
            color="error"
            variant="text"
            size="small"
            @click="$emit('remove', item.id)"
          />
        </template>

        <!-- Детали ошибок -->
        <template #expanded-row="{ columns, item }">
          <td :colspan="columns.length">
            <v-alert
              v-if="!item.isValid"
              type="error"
              variant="tonal"
              class="ma-2"
              :closable="false"
            >
              <template #prepend>
                <v-icon>mdi-alert-circle</v-icon>
              </template>
              <div>
                <p class="mb-2"><strong>Ошибки валидации:</strong></p>
                <ul class="mb-0">
                  <li v-if="!item.login.trim()">Логин обязателен</li>
                  <li v-if="item.login.length > 100">Логин не должен превышать 100 символов</li>
                  <li v-if="item.type === 'Локальная' && !item.password">
                    Пароль обязателен для локального типа
                  </li>
                  <li
                    v-if="item.type === 'Локальная' && item.password && item.password.length > 100"
                  >
                    Пароль не должен превышать 100 символов
                  </li>
                  <li v-if="item.label.length > 50">Метка не должна превышать 50 символов</li>
                </ul>
              </div>
            </v-alert>
          </td>
        </template>
      </v-data-table>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Account } from "@/types/account";

interface Props {
  accounts: Account[];
}

interface Emits {
  (e: "add"): void;
  (e: "remove", id: string): void;
  (e: "update", account: Account): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const accountTypes = [
  { title: "LDAP", value: "LDAP" },
  { title: "Локальная", value: "Локальная" },
];

const headers = [
  { title: "Метка", key: "label", sortable: false, width: "20%" },
  { title: "Тип записи", key: "type", sortable: true, width: "15%" },
  { title: "Логин", key: "login", sortable: false, width: "25%" },
  { title: "Пароль", key: "password", sortable: false, width: "25%" },
  { title: "Статус", key: "isValid", sortable: true, width: "10%" },
  { title: "Действия", key: "actions", sortable: false, width: "5%" },
];

const updateAccount = (account: Account) => {
  // Если тип записи изменился на LDAP, обнуляем пароль
  if (account.type === "LDAP") {
    account.password = null;
  }
  emit("update", account);
};
</script>

<style scoped>
.accounts-table {
  height: 100%;
  width: 100%;
}

:deep(.v-data-table) {
  border-radius: 0;
  width: 100%;
}

:deep(.v-data-table__td) {
  padding: 8px 16px;
  white-space: nowrap;
}

:deep(.v-data-table__th) {
  padding: 12px 16px;
  white-space: nowrap;
}

:deep(.v-text-field) {
  margin: 0;
}

:deep(.v-select) {
  margin: 0;
}

.min-width-150 {
  min-width: 150px;
}

.min-width-200 {
  min-width: 200px;
}

:deep(.v-data-table__wrapper) {
  overflow-x: auto;
}

:deep(.v-data-table-header) {
  position: sticky;
  top: 0;
  z-index: 1;
  background: white;
}
</style>
