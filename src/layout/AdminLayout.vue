<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  ArrowDown,
  Expand,
  Fold,
  Odometer,
  SwitchButton,
  Tickets,
  User,
  UserFilled
} from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const isCollapsed = ref(false)
const isMobile = ref(false)
const mobileOpen = ref(false)

function updateViewport() {
  isMobile.value = window.innerWidth < 768
  if (!isMobile.value) mobileOpen.value = false
}

onMounted(() => {
  updateViewport()
  window.addEventListener('resize', updateViewport)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateViewport)
})

const pageTitle = computed(() => {
  const title = route.meta.title
  return typeof title === 'string' ? title : 'Dashboard'
})

function toggleSidebar() {
  if (isMobile.value) mobileOpen.value = !mobileOpen.value
  else isCollapsed.value = !isCollapsed.value
}

function handleMenuSelect() {
  if (isMobile.value) mobileOpen.value = false
}

function handleCommand(command: string) {
  if (command === 'profile') router.push('/profile')
  if (command === 'logout') {
    auth.logout()
    router.replace('/login')
  }
}
</script>

<template>
  <div class="layout">
    <aside
      class="sidebar"
      :class="{ collapsed: isCollapsed && !isMobile, open: isMobile && mobileOpen }"
    >
      <div class="logo">
        <span class="logo-mark">S</span>
        <span v-show="!(isCollapsed && !isMobile)" class="logo-text">ShopAdmin</span>
      </div>
      <el-menu
        :default-active="route.path"
        router
        :collapse="isCollapsed && !isMobile"
        :collapse-transition="false"
        class="side-menu"
        background-color="#0f172a"
        text-color="#94a3b8"
        active-text-color="#ffffff"
        @select="handleMenuSelect"
      >
        <el-menu-item index="/dashboard">
          <el-icon><Odometer /></el-icon>
          <template #title>Dashboard</template>
        </el-menu-item>
        <el-menu-item index="/orders">
          <el-icon><Tickets /></el-icon>
          <template #title>Orders</template>
        </el-menu-item>
        <el-menu-item index="/users">
          <el-icon><UserFilled /></el-icon>
          <template #title>Users</template>
        </el-menu-item>
        <el-menu-item index="/profile">
          <el-icon><User /></el-icon>
          <template #title>Profile</template>
        </el-menu-item>
      </el-menu>
      <div v-show="!(isCollapsed && !isMobile)" class="sidebar-footer">Vue 3 · Element Plus</div>
    </aside>

    <div v-if="isMobile && mobileOpen" class="overlay" @click="mobileOpen = false" />

    <div class="main">
      <header class="header">
        <div class="header-left">
          <el-button text class="toggle-btn" aria-label="Toggle sidebar" @click="toggleSidebar">
            <el-icon :size="20">
              <Fold v-if="isCollapsed && !isMobile" />
              <Expand v-else />
            </el-icon>
          </el-button>
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/dashboard' }">Home</el-breadcrumb-item>
            <el-breadcrumb-item>{{ pageTitle }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>

        <el-dropdown trigger="click" @command="handleCommand">
          <span class="user-chip">
            <el-avatar :size="30" class="user-avatar">
              {{ (auth.user?.username || 'A').slice(0, 1).toUpperCase() }}
            </el-avatar>
            <span class="user-name">{{ auth.user?.username || 'admin' }}</span>
            <el-icon><ArrowDown /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">Profile</el-dropdown-item>
              <el-dropdown-item command="logout" :icon="SwitchButton" divided>Log out</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </header>

      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.sidebar {
  display: flex;
  flex-direction: column;
  width: 232px;
  flex-shrink: 0;
  background: var(--sidebar-bg);
  color: #fff;
  transition: width 0.2s ease, transform 0.2s ease;
  z-index: 30;
}

.sidebar.collapsed {
  width: 64px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 60px;
  padding: 0 18px;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.2px;
  white-space: nowrap;
  overflow: hidden;
}

.logo-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--primary);
  font-size: 14px;
  flex-shrink: 0;
}

.side-menu {
  flex: 1;
  border-right: none;
  padding-top: 8px;
}

.side-menu :deep(.el-menu-item) {
  height: 46px;
  margin: 2px 8px;
  border-radius: 8px;
}

.side-menu :deep(.el-menu-item:hover) {
  background-color: #1e293b;
  color: #fff;
}

.side-menu :deep(.el-menu-item.is-active) {
  background-color: #1e293b;
  color: #fff;
}

.side-menu.el-menu--collapse :deep(.el-menu-item) {
  margin: 2px 6px;
}

.sidebar-footer {
  padding: 14px 18px;
  font-size: 11px;
  color: #64748b;
  white-space: nowrap;
  overflow: hidden;
}

.main {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 60px;
  padding: 0 18px;
  background: #fff;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.toggle-btn {
  color: #475569;
}

.user-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--text-main);
  cursor: pointer;
}

.user-avatar {
  background: var(--primary);
  color: #fff;
  font-weight: 600;
}

.content {
  flex: 1;
  overflow-y: auto;
  padding: 22px;
}

.overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  z-index: 25;
}

@media (max-width: 767px) {
  .sidebar {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    width: 232px;
    transform: translateX(-100%);
  }

  .sidebar.open {
    transform: translateX(0);
  }

  .content {
    padding: 14px;
  }

  .user-name {
    display: none;
  }
}
</style>
