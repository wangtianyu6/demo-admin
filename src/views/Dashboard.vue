<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from 'vue'
import { useRouter } from 'vue-router'
import { Money, ShoppingCart, TrendCharts, UserFilled } from '@element-plus/icons-vue'
import type { EChartsOption } from 'echarts'
import StatCard from '@/components/StatCard.vue'
import ChartCard from '@/components/ChartCard.vue'
import { categoryShare, mockOrders, revenueByMonth } from '@/mock/data'
import { formatMoney, orderTagType } from '@/utils/format'

const router = useRouter()

interface Stat {
  title: string
  value: string
  change: number
  icon: Component
  color: string
}

const stats: Stat[] = [
  { title: 'Total Revenue', value: '$48,920', change: 12.5, icon: Money, color: '#409eff' },
  { title: 'Orders', value: '1,284', change: 8.2, icon: ShoppingCart, color: '#67c23a' },
  { title: 'New Customers', value: '356', change: 3.1, icon: UserFilled, color: '#e6a23c' },
  { title: 'Conversion Rate', value: '3.42%', change: -0.4, icon: TrendCharts, color: '#f56c6c' }
]

const recentOrders = computed(() => mockOrders.slice(-6).reverse())

const revenueOption: EChartsOption = {
  tooltip: { trigger: 'axis' },
  grid: { left: 8, right: 16, top: 20, bottom: 4, containLabel: true },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: revenueByMonth.labels,
    axisLine: { lineStyle: { color: '#cbd5e1' } },
    axisTick: { show: false },
    axisLabel: { color: '#64748b' }
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      color: '#64748b',
      formatter: (value: number) => '$' + Math.round(value / 1000) + 'k'
    },
    splitLine: { lineStyle: { color: '#eef2f7' } }
  },
  series: [
    {
      name: 'Revenue',
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 6,
      data: revenueByMonth.revenue,
      lineStyle: { width: 3, color: '#409eff' },
      itemStyle: { color: '#409eff' },
      areaStyle: { color: 'rgba(64, 158, 255, 0.12)' }
    }
  ]
}

const categoryOption: EChartsOption = {
  tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
  legend: {
    bottom: 0,
    icon: 'circle',
    itemWidth: 8,
    itemHeight: 8,
    textStyle: { color: '#64748b' }
  },
  series: [
    {
      name: 'Categories',
      type: 'pie',
      radius: ['46%', '70%'],
      center: ['50%', '42%'],
      itemStyle: { borderRadius: 6, borderColor: '#fff', borderWidth: 2 },
      label: { show: false },
      data: categoryShare.map((item) => ({ name: item.name, value: item.value })),
      color: ['#409eff', '#67c23a', '#e6a23c', '#909399', '#f56c6c']
    }
  ]
}
</script>

<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h2>Dashboard</h2>
        <p>Overview of your store performance.</p>
      </div>
      <el-button @click="router.push('/orders')">View orders</el-button>
    </div>

    <div class="stats-grid">
      <StatCard
        v-for="s in stats"
        :key="s.title"
        :title="s.title"
        :value="s.value"
        :change="s.change"
        :icon="s.icon"
        :color="s.color"
      />
    </div>

    <div class="charts-grid">
      <ChartCard title="Revenue Trend" subtitle="Last 12 months" :option="revenueOption" />
      <ChartCard title="Sales by Category" subtitle="Share of total" :option="categoryOption" />
    </div>

    <div class="panel">
      <div class="panel-head">
        <h3>Recent orders</h3>
        <el-button link type="primary" @click="router.push('/orders')">View all</el-button>
      </div>
      <el-table :data="recentOrders" style="width: 100%">
        <el-table-column prop="id" label="Order" width="120" />
        <el-table-column prop="customer" label="Customer" min-width="160" />
        <el-table-column prop="product" label="Product" min-width="190" />
        <el-table-column label="Amount" width="110" align="right">
          <template #default="{ row }">{{ formatMoney(row.amount) }}</template>
        </el-table-column>
        <el-table-column label="Status" width="120">
          <template #default="{ row }">
            <el-tag :type="orderTagType(row.status)" effect="light" round>{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="date" label="Date" width="120" />
      </el-table>
    </div>
  </div>
</template>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.charts-grid {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 16px;
}

@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 1024px) {
  .charts-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
