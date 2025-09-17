<template>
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
              {{ stats.total }}
            </div>
            <div class="text-body-2 text-grey">Всего записей</div>
          </v-card>
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <v-card variant="outlined" class="text-center pa-4">
            <div class="text-h4 font-weight-bold text-success mb-2">
              {{ stats.valid }}
            </div>
            <div class="text-body-2 text-grey">Валидных записей</div>
          </v-card>
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <v-card variant="outlined" class="text-center pa-4">
            <div class="text-h4 font-weight-bold text-info mb-2">
              {{ stats.ldap }}
            </div>
            <div class="text-body-2 text-grey">LDAP записей</div>
          </v-card>
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <v-card variant="outlined" class="text-center pa-4">
            <div class="text-h4 font-weight-bold text-warning mb-2">
              {{ stats.local }}
            </div>
            <div class="text-body-2 text-grey">Локальных записей</div>
          </v-card>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
/**
 * Компонент статистики учетных записей
 * Отображает статистику учетных записей в карточном макете
 */

interface AccountStats {
  ldap: number;
  local: number;
  total: number;
  valid: number;
}

interface Props {
  /**
   * Данные статистики учетных записей
   */
  stats: AccountStats;
}

defineProps<Props>();
</script>
