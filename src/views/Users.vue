<script setup lang="ts">
import { computed, nextTick, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { Delete, Edit, Plus, Search } from '@element-plus/icons-vue'
import { mockUsers } from '@/mock/data'
import type { UserItem, UserRole, UserStatus } from '@/mock/data'
import type { TagType } from '@/utils/format'

const users = ref<UserItem[]>(mockUsers.map((u) => ({ ...u })))
const keyword = ref('')

const filtered = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  if (!kw) return users.value
  return users.value.filter(
    (u) => u.name.toLowerCase().includes(kw) || u.email.toLowerCase().includes(kw)
  )
})

const roleTagMap: Record<UserRole, TagType> = {
  Admin: 'primary',
  Editor: 'warning',
  Viewer: 'info'
}

function roleTag(role: UserRole): TagType {
  return roleTagMap[role]
}

const dialogVisible = ref(false)
const editingId = ref<number | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<{ name: string; email: string; role: UserRole; status: UserStatus }>({
  name: '',
  email: '',
  role: 'Viewer',
  status: 'Active'
})

const rules: FormRules = {
  name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
  email: [
    { required: true, message: 'Email is required', trigger: 'blur' },
    { type: 'email', message: 'Please enter a valid email', trigger: ['blur', 'change'] }
  ]
}

function openCreate() {
  editingId.value = null
  Object.assign(form, { name: '', email: '', role: 'Viewer', status: 'Active' })
  dialogVisible.value = true
  nextTick(() => formRef.value?.clearValidate())
}

function openEdit(row: unknown) {
  const user = row as UserItem
  editingId.value = user.id
  Object.assign(form, {
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status
  })
  dialogVisible.value = true
  nextTick(() => formRef.value?.clearValidate())
}

async function submit() {
  if (!formRef.value) return
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  if (editingId.value !== null) {
    const target = users.value.find((u) => u.id === editingId.value)
    if (target) {
      Object.assign(target, {
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role,
        status: form.status
      })
    }
    ElMessage.success('User updated')
  } else {
    const nextId = Math.max(1000, ...users.value.map((u) => u.id)) + 1
    users.value.unshift({
      id: nextId,
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
      status: form.status,
      createdAt: new Date().toISOString().slice(0, 10)
    })
    ElMessage.success('User created')
  }
  dialogVisible.value = false
}

async function removeUser(row: unknown) {
  const user = row as UserItem
  try {
    await ElMessageBox.confirm(
      `Delete ${user.name}? This action cannot be undone.`,
      'Delete user',
      { type: 'warning', confirmButtonText: 'Delete', cancelButtonText: 'Cancel' }
    )
    users.value = users.value.filter((u) => u.id !== user.id)
    ElMessage.success('User deleted')
  } catch {
    // cancelled
  }
}
</script>

<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h2>Users</h2>
        <p>Manage team members and their access levels.</p>
      </div>
      <el-button type="primary" :icon="Plus" @click="openCreate">Add user</el-button>
    </div>

    <div class="panel">
      <div class="toolbar">
        <el-input
          v-model="keyword"
          class="search-input"
          placeholder="Search name or email"
          clearable
          :prefix-icon="Search"
        />
        <span class="muted result-count">{{ filtered.length }} users</span>
      </div>

      <el-table :data="filtered" style="width: 100%">
        <el-table-column label="Name" min-width="190">
          <template #default="{ row }">
            <div class="user-cell">
              <el-avatar :size="30" class="cell-avatar">{{ row.name.slice(0, 1) }}</el-avatar>
              <span class="cell-main">{{ row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="email" label="Email" min-width="230" />
        <el-table-column label="Role" width="110">
          <template #default="{ row }">
            <el-tag :type="roleTag(row.role)" effect="light" round>{{ row.role }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="Status" width="110">
          <template #default="{ row }">
            <el-tag :type="row.status === 'Active' ? 'success' : 'info'" effect="light" round>
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="Created" width="120" />
        <el-table-column label="Actions" width="150" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" :icon="Edit" @click="openEdit(row)">Edit</el-button>
            <el-button link type="danger" :icon="Delete" @click="removeUser(row)">Delete</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog
      v-model="dialogVisible"
      :title="editingId === null ? 'Add user' : 'Edit user'"
      width="min(460px, 92vw)"
      destroy-on-close
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="Full name" prop="name">
          <el-input v-model="form.name" placeholder="e.g. Jane Cooper" />
        </el-form-item>
        <el-form-item label="Email" prop="email">
          <el-input v-model="form.email" placeholder="jane@example.com" />
        </el-form-item>
        <el-form-item label="Role" prop="role">
          <el-select v-model="form.role" style="width: 100%">
            <el-option label="Admin" value="Admin" />
            <el-option label="Editor" value="Editor" />
            <el-option label="Viewer" value="Viewer" />
          </el-select>
        </el-form-item>
        <el-form-item label="Status" prop="status">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="Active" value="Active" />
            <el-option label="Disabled" value="Disabled" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="submit">Save</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.user-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.cell-avatar {
  background: #e0edff;
  color: #2563eb;
  font-weight: 600;
  flex-shrink: 0;
}
</style>
