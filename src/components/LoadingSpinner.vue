<template>
  <div v-if="loading" class="loading-overlay">
    <div class="loading-spinner">
      <v-progress-circular indeterminate color="primary" size="64" width="4" />
      <p v-if="message" class="mt-4 text-center">{{ message }}</p>
    </div>
  </div>
  <slot v-else />
</template>

<script setup lang="ts">
/**
 * Компонент индикатора загрузки
 * Отображает индикатор загрузки при выборке данных или их обработке
 */

interface Props {
  /**
   * Находится ли компонент в состоянии загрузки
   */
  loading?: boolean;

  /**
   * Необязательное сообщение для отображения под спиннером
   */
  message?: string;
}

withDefaults(defineProps<Props>(), {
  loading: false,
  message: 'Загрузка...',
});
</script>

<style scoped>
.loading-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgb(255, 255, 255, 0.8);
}

.loading-spinner {
  text-align: center;
}
</style>
