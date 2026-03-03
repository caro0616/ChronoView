<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()
const router = useRouter()
const sidebarOpen = ref(false)

const navigation = [
  { name: 'Tracker', href: '/dashboard', icon: '⏱' },
  { name: 'Statistics', href: '/statistics', icon: '📊' },
  { name: 'Goals', href: '/goals', icon: '🎯' },
]

function handleLogout(): void {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="layout">
    <!-- Backdrop -->
    <div v-if="sidebarOpen" class="backdrop" @click="sidebarOpen = false" />

    <!-- Sidebar -->
    <aside class="sidebar" :class="{ open: sidebarOpen }">
      <div class="sidebar-logo">
        <div class="logo-icon">⏱</div>
        <span>ChronoView</span>
      </div>
      <nav class="sidebar-nav">
        <RouterLink
          v-for="item in navigation"
          :key="item.name"
          :to="item.href"
          class="nav-item"
          active-class="active"
          @click="sidebarOpen = false"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          {{ item.name }}
        </RouterLink>
      </nav>
      <div class="sidebar-footer">
        <RouterLink to="/settings" class="nav-item" active-class="active" @click="sidebarOpen = false">
          <span class="nav-icon">⚙️</span> Settings
        </RouterLink>
      </div>
    </aside>

    <!-- Main -->
    <div class="main">
      <header class="topbar">
        <button class="menu-btn" @click="sidebarOpen = true">☰</button>
        <div class="topbar-right">
          <div class="user-menu">
            <div class="avatar">{{ (authStore.currentUser?.name ?? 'JD').split(' ').map(n => n[0]).join('') }}</div>
            <span class="user-name">{{ authStore.currentUser?.name ?? 'John Doe' }}</span>
            <div class="dropdown">
              <RouterLink to="/admin" class="dropdown-item">🛡 Admin Panel</RouterLink>
              <hr />
              <button class="dropdown-item danger" @click="handleLogout">↩ Log out</button>
            </div>
          </div>
        </div>
      </header>
      <main class="content">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.layout { display: flex; min-height: 100vh; background: var(--color-background); }
.backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 40; }

/* Sidebar */
.sidebar { position: fixed; inset-y: 0; left: 0; width: 16rem; background: var(--color-sidebar); border-right: 1px solid var(--color-sidebar-border); display: flex; flex-direction: column; z-index: 50; transform: translateX(-100%); transition: transform 0.3s; }
.sidebar.open { transform: translateX(0); }
@media (min-width: 1024px) { .sidebar { position: static; transform: none; } }
.sidebar-logo { height: 4rem; display: flex; align-items: center; gap: 0.5rem; padding: 0 1.5rem; border-bottom: 1px solid var(--color-sidebar-border); font-size: 1.1rem; font-weight: 600; color: var(--color-sidebar-foreground); }
.logo-icon { width: 2rem; height: 2rem; background: var(--color-primary); border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; }
.sidebar-nav { flex: 1; padding: 1rem; display: flex; flex-direction: column; gap: 0.25rem; }
.sidebar-footer { padding: 1rem; border-top: 1px solid var(--color-sidebar-border); }
.nav-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.625rem 0.75rem; border-radius: 0.5rem; font-size: 0.875rem; font-weight: 500; color: rgba(255,255,255,0.6); text-decoration: none; transition: all 0.15s; }
.nav-item:hover, .nav-item.active { background: var(--color-sidebar-accent); color: var(--color-sidebar-foreground); }
.nav-item.active { color: var(--color-sidebar-primary); }
.nav-icon { font-size: 1.1rem; }

/* Main */
.main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.topbar { height: 4rem; border-bottom: 1px solid var(--color-border); background: var(--color-card); display: flex; align-items: center; justify-content: space-between; padding: 0 1.5rem; }
.menu-btn { background: none; border: none; font-size: 1.25rem; cursor: pointer; color: var(--color-foreground); padding: 0.5rem; }
@media (min-width: 1024px) { .menu-btn { display: none; } }
.topbar-right { margin-left: auto; }
.user-menu { position: relative; display: flex; align-items: center; gap: 0.5rem; cursor: pointer; }
.user-menu:hover .dropdown { display: block; }
.avatar { width: 2rem; height: 2rem; background: var(--color-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 600; color: var(--color-primary-foreground); }
.user-name { font-size: 0.875rem; font-weight: 500; color: var(--color-foreground); }
.dropdown { display: none; position: absolute; top: 100%; right: 0; background: var(--color-popover); border: 1px solid var(--color-border); border-radius: 0.5rem; padding: 0.5rem; min-width: 10rem; box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 10; }
.dropdown-item { display: block; width: 100%; padding: 0.5rem 0.75rem; font-size: 0.875rem; color: var(--color-foreground); text-decoration: none; border: none; background: none; cursor: pointer; border-radius: 0.25rem; text-align: left; }
.dropdown-item:hover { background: var(--color-accent); }
.dropdown-item.danger { color: var(--color-destructive); }
.dropdown hr { border-color: var(--color-border); margin: 0.25rem 0; }
.content { flex: 1; overflow: auto; padding: 1.5rem; }
</style>
