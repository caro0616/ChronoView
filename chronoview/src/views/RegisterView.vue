<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)

const passwordRequirements = computed(() => [
  { label: 'At least 8 characters', met: password.value.length >= 8 },
  { label: 'Contains a number', met: /\d/.test(password.value) },
  { label: 'Contains uppercase letter', met: /[A-Z]/.test(password.value) },
])

const passwordsMatch = computed(() => password.value === confirmPassword.value && confirmPassword.value.length > 0)
const allRequirementsMet = computed(() => passwordRequirements.value.every((r) => r.met))

async function handleSubmit(): Promise<void> {
  if (!passwordsMatch.value) return
  await authStore.register(name.value, email.value, password.value)
  await router.push('/dashboard')
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-container">
      <div class="brand">
        <div class="brand-icon">⏱</div>
        <h1>ChronoView</h1>
        <p>Start tracking your time today</p>
      </div>

      <div class="auth-card">
        <div class="auth-card-header">
          <h2>Create an account</h2>
          <p>Enter your details to get started</p>
        </div>
        <form @submit.prevent="handleSubmit" class="auth-form">
          <div class="form-group">
            <label for="name">Full Name</label>
            <input id="name" v-model="name" type="text" placeholder="John Doe" required class="form-input" />
          </div>

          <div class="form-group">
            <label for="email">Email</label>
            <input id="email" v-model="email" type="email" placeholder="name@example.com" required class="form-input" />
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <div class="input-wrapper">
              <input id="password" v-model="password" :type="showPassword ? 'text' : 'password'" placeholder="Create a password" required class="form-input" />
              <button type="button" class="eye-btn" @click="showPassword = !showPassword">
                {{ showPassword ? '🙈' : '👁️' }}
              </button>
            </div>
            <ul v-if="password.length > 0" class="requirements">
              <li v-for="req in passwordRequirements" :key="req.label" :class="{ met: req.met }">
                {{ req.met ? '✓' : '○' }} {{ req.label }}
              </li>
            </ul>
          </div>

          <div class="form-group">
            <label for="confirm">Confirm Password</label>
            <input id="confirm" v-model="confirmPassword" type="password" placeholder="Confirm your password" required class="form-input" />
            <p v-if="confirmPassword.length > 0 && !passwordsMatch" class="error-msg">Passwords do not match</p>
          </div>

          <button type="submit" class="btn-submit" :disabled="authStore.isLoading || !passwordsMatch || !allRequirementsMet">
            {{ authStore.isLoading ? 'Creating account...' : 'Create account' }}
          </button>
        </form>

        <p class="auth-footer-text">
          Already have an account?
          <RouterLink to="/login" class="link-primary">Sign in</RouterLink>
        </p>
      </div>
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
.form-input { padding: 0.5rem 0.75rem; background: var(--color-input); border: 1px solid var(--color-border); border-radius: 0.5rem; color: var(--color-foreground); font-size: 0.875rem; width: 100%; box-sizing: border-box; }
.input-wrapper { position: relative; }
.input-wrapper .form-input { padding-right: 2.5rem; }
.eye-btn { position: absolute; right: 0.5rem; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; font-size: 1rem; }
.requirements { list-style: none; padding: 0; margin: 0.25rem 0 0; display: flex; flex-direction: column; gap: 0.2rem; }
.requirements li { font-size: 0.75rem; color: var(--color-muted-foreground); }
.requirements li.met { color: var(--color-primary); }
.error-msg { font-size: 0.75rem; color: var(--color-destructive); margin: 0; }
.btn-submit { width: 100%; padding: 0.625rem; background: var(--color-primary); color: var(--color-primary-foreground); border: none; border-radius: 0.5rem; font-size: 0.9rem; font-weight: 500; cursor: pointer; transition: opacity 0.2s; }
.btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }
.auth-footer-text { margin-top: 1.25rem; text-align: center; font-size: 0.875rem; color: var(--color-muted-foreground); }
.link-primary { color: var(--color-primary); text-decoration: none; font-weight: 500; }
</style>
