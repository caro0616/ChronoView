<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const showPassword = ref(false)

async function handleSubmit(): Promise<void> {
  await authStore.login(email.value, password.value)
  await router.push('/dashboard')
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-container">
      <div class="brand">
        <div class="brand-icon">⏱</div>
        <h1>ChronoView</h1>
        <p>Track your time, achieve your goals</p>
      </div>

      <div class="auth-card">
        <div class="auth-card-header">
          <h2>Welcome back</h2>
          <p>Enter your credentials to access your account</p>
        </div>
        <form @submit.prevent="handleSubmit" class="auth-form">
          <div class="form-group">
            <label for="email">Email</label>
            <input id="email" v-model="email" type="email" placeholder="name@example.com" required autocomplete="email" class="form-input" />
          </div>

          <div class="form-group">
            <div class="label-row">
              <label for="password">Password</label>
              <RouterLink to="/forgot-password" class="link-sm">Forgot password?</RouterLink>
            </div>
            <div class="input-wrapper">
              <input id="password" v-model="password" :type="showPassword ? 'text' : 'password'" placeholder="Enter your password" required autocomplete="current-password" class="form-input" />
              <button type="button" class="eye-btn" @click="showPassword = !showPassword">
                {{ showPassword ? '🙈' : '👁️' }}
              </button>
            </div>
          </div>

          <button type="submit" class="btn-submit" :disabled="authStore.isLoading">
            {{ authStore.isLoading ? 'Signing in...' : 'Sign in' }}
          </button>
        </form>

        <p class="auth-footer-text">
          Don't have an account?
          <RouterLink to="/register" class="link-primary">Sign up</RouterLink>
        </p>
      </div>

      <p class="legal-text">
        By continuing, you agree to our
        <RouterLink to="/terms" class="link-underline">Terms of Service</RouterLink>
        and
        <RouterLink to="/privacy" class="link-underline">Privacy Policy</RouterLink>
      </p>
    </div>
  </div>
</template>

<style scoped>
.auth-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: var(--color-background); padding: 1rem; }
.auth-container { width: 100%; max-width: 26rem; display: flex; flex-direction: column; gap: 1.5rem; }
.brand { text-align: center; }
.brand-icon { width: 3rem; height: 3rem; background: var(--color-primary); border-radius: 0.75rem; display: inline-flex; align-items: center; justify-content: center; font-size: 1.5rem; margin-bottom: 0.5rem; }
.brand h1 { font-size: 1.5rem; font-weight: 700; color: var(--color-foreground); margin: 0; }
.brand p { color: var(--color-muted-foreground); font-size: 0.875rem; margin: 0.25rem 0 0; }
.auth-card { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; padding: 1.5rem; }
.auth-card-header { margin-bottom: 1.25rem; }
.auth-card-header h2 { font-size: 1.25rem; font-weight: 600; color: var(--color-card-foreground); margin: 0 0 0.25rem; }
.auth-card-header p { color: var(--color-muted-foreground); font-size: 0.875rem; margin: 0; }
.auth-form { display: flex; flex-direction: column; gap: 1rem; }
.form-group { display: flex; flex-direction: column; gap: 0.375rem; }
.form-group label { font-size: 0.875rem; font-weight: 500; color: var(--color-card-foreground); }
.label-row { display: flex; justify-content: space-between; align-items: center; }
.form-input { padding: 0.5rem 0.75rem; background: var(--color-input); border: 1px solid var(--color-border); border-radius: 0.5rem; color: var(--color-foreground); font-size: 0.875rem; width: 100%; box-sizing: border-box; }
.input-wrapper { position: relative; }
.input-wrapper .form-input { padding-right: 2.5rem; }
.eye-btn { position: absolute; right: 0.5rem; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; font-size: 1rem; }
.btn-submit { width: 100%; padding: 0.625rem; background: var(--color-primary); color: var(--color-primary-foreground); border: none; border-radius: 0.5rem; font-size: 0.9rem; font-weight: 500; cursor: pointer; transition: opacity 0.2s; }
.btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }
.auth-footer-text { margin-top: 1.25rem; text-align: center; font-size: 0.875rem; color: var(--color-muted-foreground); }
.link-primary { color: var(--color-primary); text-decoration: none; font-weight: 500; }
.link-sm { font-size: 0.8rem; color: var(--color-primary); text-decoration: none; }
.link-underline { color: var(--color-muted-foreground); }
.legal-text { text-align: center; font-size: 0.75rem; color: var(--color-muted-foreground); }
</style>
