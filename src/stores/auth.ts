import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'demo-admin-auth'

interface AuthUser {
  username: string
}

function loadUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as AuthUser) : null
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(loadUser())
  const isLoggedIn = computed(() => user.value !== null)

  function login(username: string, password: string): boolean {
    if (username.trim() === 'admin' && password === 'admin123') {
      user.value = { username: username.trim() }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user.value))
      return true
    }
    return false
  }

  function logout(): void {
    user.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  return { user, isLoggedIn, login, logout }
})
