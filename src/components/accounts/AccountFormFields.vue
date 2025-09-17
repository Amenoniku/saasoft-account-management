<template>
  <div class="account-form-fields">
    <!-- Поле метки -->
    <v-text-field
      v-model="localAccount.label"
      variant="outlined"
      density="compact"
      placeholder="Введите метки через ;"
      :maxlength="50"
      hide-details
      :error="hasLabelError"
      class="min-width-200"
      @blur="onFieldBlur"
    />

    <!-- Выбор типа учетной записи -->
    <v-select
      v-model="localAccount.type"
      :items="accountTypes"
      variant="outlined"
      density="compact"
      hide-details
      class="min-width-150"
      @update:model-value="onTypeChange"
    />

    <!-- Поле логина -->
    <v-text-field
      v-model="localAccount.login"
      variant="outlined"
      density="compact"
      placeholder="Введите логин"
      :maxlength="100"
      counter
      hide-details
      :error="hasLoginError"
      class="min-width-200"
      @blur="onFieldBlur"
    />

    <!-- Поле пароля (условное) -->
    <v-text-field
      v-if="localAccount.type === 'Локальная'"
      v-model="localAccount.password"
      type="password"
      variant="outlined"
      density="compact"
      placeholder="Введите пароль"
      :maxlength="100"
      counter
      hide-details
      :error="hasPasswordError"
      class="min-width-200"
      @blur="onFieldBlur"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';

import type { Account, AccountType } from '@/types/account';

import { isAccountValid, validateAccount } from '@/utils/validation';

interface Emits {
  (e: 'update', account: Account): void;
}

interface Props {
  account: Account;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

// Локальная копия учетной записи для v-model
const localAccount = ref<Account>({ ...props.account });

// Следим за изменениями в prop и обновляем локальную копию
watch(
  () => props.account,
  (newAccount) => {
    localAccount.value = { ...newAccount };
  },
  { deep: true },
);

// Варианты типов учетных записей
const accountTypes = [
  { title: 'LDAP', value: 'LDAP' },
  { title: 'Локальная', value: 'Локальная' },
];

// Отслеживание состояния ошибок
const hasLoginError = computed(() => {
  const errors = validateAccount(localAccount.value);
  return errors.login.length > 0;
});

const hasPasswordError = computed(() => {
  const errors = validateAccount(localAccount.value);
  return errors.password.length > 0;
});

const hasLabelError = computed(() => {
  const errors = validateAccount(localAccount.value);
  return errors.label.length > 0;
});

// Обработка событий потери фокуса
const onFieldBlur = () => {
  // Проверяем учетную запись перед отправкой
  const errors = validateAccount(localAccount.value);
  localAccount.value.isValid = isAccountValid(errors);

  // Отправляем обновленную учетную запись
  emit('update', localAccount.value);
};

// Обработка изменения типа учетной записи
const onTypeChange = (newType: AccountType) => {
  // Если изменяем на LDAP, очищаем пароль
  if (newType === 'LDAP') {
    localAccount.value.password = null;
  }
  // Проверяем учетную запись
  const errors = validateAccount(localAccount.value);
  localAccount.value.isValid = isAccountValid(errors);

  // Отправляем обновленную учетную запись
  emit('update', localAccount.value);
};
</script>

<style scoped>
.account-form-fields {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.5rem 0;
}
@media (min-width: 1200px) {
  .account-form-fields {
    flex-direction: row;
  }
}

.min-width-150 {
  min-width: 150px;
}

.min-width-200 {
  min-width: 200px;
}
</style>
