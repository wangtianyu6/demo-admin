<script setup lang="ts">
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Search, View } from '@element-plus/icons-vue'
import { mockOrders } from '@/mock/data'
import type { Order, OrderStatus } from '@/mock/data'
import { formatMoney, orderTagType } from '@/utils/format'

const orders = ref<Order[]>(mockOrders.map((o) => ({ ...o })))

const keyword = ref('')
const status = ref<OrderStatus | ''>('')
const page = ref(1)
const pageSize = ref(10)

const statusOptions: OrderStatus[] = ['Paid', 'Pending', 'Shipped', 'Refunded']

const filtered = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  return orders.value.filter((o) => {
    const matchKeyword =
      !kw || [o.id, o.customer, o.email, o.product].some((v) => v.toLowerCase().includes(kw))
    const matchStatus = !status.value || o.status === status.value
    return matchKeyword && matchStatus
  })
})

const paged = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filtered.value.slice(start, start + pageSize.value)
})

function applyFilters() {
  page.value = 1
}

function resetFilters() {
  keyword.value = ''
  status.value = ''
  page.value = 1
}

function handleSizeChange() {
  page.value = 1
}

const drawerVisible = ref(false)
const current = ref<Order | null>(null)
const draftStatus = ref<OrderStatus>('Paid')

function openDetail(row: unknown) {
  const order = row as Order
  current.value = order
  draftStatus.value = order.status
  drawerVisible.value = true
}

function saveStatus() {
  if (!current.value) return
  current.value.status = draftStatus.value
  ElMessage.success(`Order ${current.value.id} marked as ${draftStatus.value}`)
  drawerVisible.value = false
}
</script>

<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h2>Orders</h2>
        <p>Search, filter and update customer orders.</p>
      </div>
    </div>

    <div class="panel">
      <div class="toolbar">
        <el-input
          v-model="keyword"
          class="search-input"
          placeholder="Search order, customer or product"
          clearable
          :prefix-icon="Search"
          @input="applyFilters"
          @clear="applyFilters"
        />
        <el-select
          v-model="status"
          class="status-select"
          placeholder="All statuses"
          clearable
          @change="applyFilters"
        >
          <el-option v-for="s in statusOptions" :key="s" :label="s" :value="s" />
        </el-select>
        <el-button @click="resetFilters">Reset</el-button>
        <span class="muted result-count">{{ filtered.length }} orders</span>
      </div>

      <el-table :data="paged" style="width: 100%">
        <el-table-column prop="id" label="Order" width="120" />
        <el-table-column label="Customer" min-width="200">
          <template #default="{ row }">
            <div class="cell-main">{{ row.customer }}</div>
            <div class="muted">{{ row.email }}</div>
          </template>
        </el-table-column>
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
        <el-table-column label="Actions" width="100" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" :icon="View" @click="openDetail(row)">View</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-row">
        <el-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50]"
          :total="filtered.length"
          layout="total, sizes, prev, pager, next"
          background
          @size-change="handleSizeChange"
        />
      </div>
    </div>

    <el-drawer v-model="drawerVisible" title="Order Details" size="min(420px, 92vw)">
      <template v-if="current">
        <el-descriptions :column="1" border>
          <el-descriptions-item label="Order">{{ current.id }}</el-descriptions-item>
          <el-descriptions-item label="Customer">{{ current.customer }}</el-descriptions-item>
          <el-descriptions-item label="Email">{{ current.email }}</el-descriptions-item>
          <el-descriptions-item label="Product">{{ current.product }}</el-descriptions-item>
          <el-descriptions-item label="Amount">{{ formatMoney(current.amount) }}</el-descriptions-item>
          <el-descriptions-item label="Date">{{ current.date }}</el-descriptions-item>
        </el-descriptions>

        <div class="drawer-actions">
          <label class="drawer-label">Order status</label>
          <el-select v-model="draftStatus" style="width: 100%">
            <el-option v-for="s in statusOptions" :key="s" :label="s" :value="s" />
          </el-select>
          <el-button type="primary" class="save-btn" @click="saveStatus">Save changes</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<style scoped>
.pagination-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
  overflow-x: auto;
}

.drawer-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
}

.drawer-label {
  font-size: 13px;
  font-weight: 600;
  color: #334155;
}

.save-btn {
  width: 100%;
}
</style>
