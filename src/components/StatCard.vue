<script setup lang="ts">
import type { Component } from 'vue'
import { CaretTop, CaretBottom } from '@element-plus/icons-vue'

defineProps<{
  title: string
  value: string
  change: number
  icon: Component
  color?: string
}>()
</script>

<template>
  <div class="stat-card">
    <div
      class="stat-icon"
      :style="{
        backgroundColor: (color || '#409eff') + '1a',
        color: color || '#409eff'
      }"
    >
      <el-icon :size="22"><component :is="icon" /></el-icon>
    </div>
    <div class="stat-info">
      <p class="stat-title">{{ title }}</p>
      <p class="stat-value">{{ value }}</p>
      <p class="stat-change" :class="change >= 0 ? 'up' : 'down'">
        <el-icon :size="12">
          <CaretTop v-if="change >= 0" />
          <CaretBottom v-else />
        </el-icon>
        <span>{{ Math.abs(change) }}%</span>
        <span class="muted">vs last month</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.stat-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 12px;
}

.stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 10px;
  flex-shrink: 0;
}

.stat-info {
  min-width: 0;
}

.stat-title {
  margin: 0;
  font-size: 13px;
  color: var(--text-muted);
}

.stat-value {
  margin: 4px 0;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
}

.stat-change {
  display: flex;
  align-items: center;
  gap: 2px;
  margin: 0;
  font-size: 12px;
  font-weight: 600;
}

.stat-change .muted {
  margin-left: 4px;
  font-weight: 400;
}

.stat-change.up {
  color: #67c23a;
}

.stat-change.down {
  color: #f56c6c;
}
</style>
