import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { UserInterface } from '@/interfaces/UserInterface'
import { AuthService } from '@/services/AuthService'

const authService = new AuthService()

export const useAuthStore = defineStore('auth', () => {
  const currentUser = ref<UserInterface | null>(null)
  const isLoading = ref(false)

  async function login(email: string, password: string): Promise<void> {
    isLoading.value = true
    currentUser.value = await authService.login(email, password)
    isLoading.value = false
  }

  async function register(name: string, email: string, password: string): Promise<void> {
    isLoading.value = true
    currentUser.value = await authService.register(name, email, password)
    isLoading.value = false
  }

  function logout(): void {
    authService.logout()
    currentUser.value = null
  }

  return { currentUser, isLoading, login, register, logout }
})
