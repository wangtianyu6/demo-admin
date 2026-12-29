<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

const info = reactive({
  name: 'Admin User',
  email: 'admin@shopadmin.dev',
  role: 'Administrator',
  bio: 'Frontend developer focused on clean admin interfaces and fast, reliable delivery.'
})

function saveInfo() {
  ElMessage.success('Profile saved')
}

const pwdRef = ref<FormInstance>()
const pwd = reactive({ current: '', next: '', confirm: '' })

const pwdRules: FormRules = {
  current: [{ required: true, message: 'Please enter your current password', trigger: 'blur' }],
  next: [
    { required: true, message: 'Please enter a new password', trigger: 'blur' },
    { min: 6, message: 'Use at least 6 characters', trigger: 'blur' }
  ],
  confirm: [
    { required: true, message: 'Please confirm your new password', trigger: 'blur' },
    {
      validator: (_rule, value, callback) => {
        if (value !== pwd.next) callback(new Error('Passwords do not match'))
        else callback()
      },
      trigger: 'blur'
    }
  ]
}

async function changePassword() {
  if (!pwdRef.value) return
  const valid = await pwdRef.value.validate().catch(() => false)
  if (!valid) return
  ElMessage.success('Password updated (demo only, nothing is stored)')
  pwdRef.value.resetFields()
}
</script>

<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h2>Profile</h2>
        <p>Update your personal details and password.</p>
      </div>
    </div>

    <div class="profile-grid">
      <div class="panel">
        <div class="panel-head">
          <h3>Personal information</h3>
        </div>

        <div class="profile-top">
          <el-avatar :size="64" class="profile-avatar">
            {{ (auth.user?.username || 'A').slice(0, 1).toUpperCase() }}
          </el-avatar>
          <div>
            <div class="profile-name">{{ info.name }}</div>
            <div class="muted">{{ info.email }}</div>
          </div>
        </div>

        <el-form :model="info" label-position="top">
          <el-form-item label="Full name">
            <el-input v-model="info.name" />
          </el-form-item>
          <el-form-item label="Email">
            <el-input v-model="info.email" />
          </el-form-item>
          <el-form-item label="Role">
            <el-input v-model="info.role" disabled />
          </el-form-item>
          <el-form-item label="Bio">
            <el-input v-model="info.bio" type="textarea" :rows="3" />
          </el-form-item>
          <el-button type="primary" @click="saveInfo">Save changes</el-button>
        </el-form>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h3>Change password</h3>
        </div>

        <el-form ref="pwdRef" :model="pwd" :rules="pwdRules" label-position="top">
          <el-form-item label="Current password" prop="current">
            <el-input v-model="pwd.current" type="password" show-password />
          </el-form-item>
          <el-form-item label="New password" prop="next">
            <el-input v-model="pwd.next" type="password" show-password />
          </el-form-item>
          <el-form-item label="Confirm new password" prop="confirm">
            <el-input v-model="pwd.confirm" type="password" show-password />
          </el-form-item>
          <el-button type="primary" @click="changePassword">Update password</el-button>
        </el-form>

        <p class="muted note">This is a frontend demo — credentials are not sent to any server.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  align-items: start;
}

.profile-top {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
}

.profile-avatar {
  background: var(--primary);
  color: #fff;
  font-size: 24px;
  font-weight: 600;
}

.profile-name {
  font-size: 17px;
  font-weight: 600;
}

.note {
  margin: 14px 0 0;
}

@media (max-width: 900px) {
  .profile-grid {
    grid-template-columns: 1fr;
  }
}
</style>
