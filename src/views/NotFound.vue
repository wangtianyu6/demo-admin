<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="not-found">
    <div class="code">404</div>
    <h1>Page not found</h1>
    <p>The page you are looking for doesn't exist or has been moved.</p>
    <el-button type="primary" @click="router.push('/dashboard')">Back to Dashboard</el-button>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
  text-align: center;
  background: var(--content-bg);
}

.code {
  font-size: 84px;
  font-weight: 800;
  line-height: 1;
  color: var(--primary);
  letter-spacing: -2px;
}

h1 {
  margin: 16px 0 8px;
  font-size: 24px;
}

p {
  margin: 0 0 22px;
  color: var(--text-muted);
  font-size: 14px;
}
</style>
