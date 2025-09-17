<template>
  <div v-if="error" class="error-boundary">
    <v-alert type="error" variant="tonal" class="ma-4">
      <template #prepend>
        <v-icon>mdi-alert-circle</v-icon>
      </template>
      <div>
        <p class="mb-2"><strong>Произошла ошибка:</strong></p>
        <p class="mb-2">{{ error.message }}</p>
        <v-btn color="primary" size="small" @click="retry">
          Попробовать снова
        </v-btn>
      </div>
    </v-alert>
  </div>
  <slot v-else />
</template>

<script setup lang="ts">
import { onErrorCaptured, ref } from 'vue';

/**
 * Компонент границы ошибок
 * Перехватывает ошибки в дочерних компонентах и отображает дружественное сообщение об ошибке
 */

interface Emits {
  /**
   * Вызывается при перехвате ошибки
   * @param {Error} error - Перехваченная ошибка
   */
  (e: 'error', error: Error): void;
}

const emit = defineEmits<Emits>();

const error = ref<Error | null>(null);

/**
 * Обрабатывает ошибки, перехваченные границей
 * @param {Error} err - Перехваченная ошибка
 * @param {any} instance - Экземпляр компонента, где произошла ошибка
 * @param {string} info - Информация о том, где произошла ошибка
 * @returns {boolean} - Была ли ошибка обработана
 */
onErrorCaptured((err, instance, info) => {
  error.value = err;
  emit('error', err);
  console.error('Ошибка перехвачена границей:', err, info);
  return false;
});

/**
 * Повторяет операцию, очищая состояние ошибки
 * @returns {void}
 */
const retry = () => {
  error.value = null;
};
</script>

<style scoped>
.error-boundary {
  padding: 16px;
  border: 1px solid #ff5252;
  border-radius: 4px;
}
</style>
