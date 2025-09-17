<template>
  <account-management />
</template>

<script setup lang="ts">
import AccountManagement from '@/views/AccountManagement.vue';
</script>

<style scoped>
/**
 * Сброс стилей и базовая типографика
 */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Roboto', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/**
 * Стили для корневого элемента приложения
 */
#app {
  width: 100%;
  min-height: 100vh;
}
</style>
