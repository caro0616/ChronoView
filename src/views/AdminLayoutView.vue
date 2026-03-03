<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()
const router = useRouter()
const sidebarOpen = ref(false)

const navigation = [
  { name: 'Overview', href: '/admin', icon: '🏠' },
  { name: 'Users', href: '/admin/users', icon: '👥' },
]

function handleLogout(): void {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="layout">
    <div v-if="sidebarOpen" class="backdrop" @click="sidebarOpen = false" />

    <aside class="sidebar" :class="{ open: sidebarOpen }">
      <div class="sidebar-logo admin">
        <div class="logo-icon admin-icon">🛡</div>
        <span>Admin Panel</span>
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
          <span>{{ item.icon }}</span>
          {{ item.name }}
        </RouterLink>
      </nav>
      <div class="sidebar-footer">
        <RouterLink to="/dashboard" class="nav-item" @click="sidebarOpen = false">
          <span>⏱</span> Back to App
        </RouterLink>
      </div>
    </aside>

    <div class="main">
      <header class="topbar">
        <button class="menu-btn" @click="sidebarOpen = true">☰</button>
        <span class="admin-badge">Admin</span>
        <div class="user-menu" style="margin-left: auto;">
          <div class="avatar admin-avatar">AD</div>
          <span class="user-name">Admin User</span>
          <div class="dropdown">
            <button class="dropdown-item danger" @click="handleLogout">↩ Log out</button>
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
.sidebar { position: fixed; inset-y: 0; left: 0; width: 16rem; background: var(--color-sidebar); border-right: 1px solid var(--color-sidebar-border); display: flex; flex-direction: column; z-index: 50; transform: translateX(-100%); transition: transform 0.3s; }
.sidebar.open { transform: translateX(0); }
@media (min-width: 1024px) { .sidebar { position: static; transform: none; } }
.sidebar-logo { height: 4rem; display: flex; align-items: center; gap: 0.5rem; padding: 0 1.5rem; border-bottom: 1px solid var(--color-sidebar-border); font-size: 1.1rem; font-weight: 600; color: var(--color-sidebar-foreground); }
.logo-icon { width: 2rem; height: 2rem; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; }
.admin-icon { background: var(--color-destructive); }
.sidebar-nav { flex: 1; padding: 1rem; display: flex; flex-direction: column; gap: 0.25rem; }
.sidebar-footer { padding: 1rem; border-top: 1px solid var(--color-sidebar-border); }
.nav-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.625rem 0.75rem; border-radius: 0.5rem; font-size: 0.875rem; font-weight: 500; color: rgba(255,255,255,0.6); text-decoration: none; transition: all 0.15s; }
.nav-item:hover, .nav-item.active { background: var(--color-sidebar-accent); color: var(--color-sidebar-foreground); }
.main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.topbar { height: 4rem; border-bottom: 1px solid var(--color-border); background: var(--color-card); display: flex; align-items: center; gap: 1rem; padding: 0 1.5rem; }
.menu-btn { background: none; border: none; font-size: 1.25rem; cursor: pointer; color: var(--color-foreground); }
@media (min-width: 1024px) { .menu-btn { display: none; } }
.admin-badge { font-size: 0.75rem; font-weight: 500; color: var(--color-destructive); background: rgba(200,80,80,0.15); padding: 0.2rem 0.5rem; border-radius: 0.25rem; }
.user-menu { position: relative; display: flex; align-items: center; gap: 0.5rem; cursor: pointer; }
.user-menu:hover .dropdown { display: block; }
.avatar { width: 2rem; height: 2rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 600; color: white; }
.admin-avatar { background: var(--color-destructive); }
.user-name { font-size: 0.875rem; font-weight: 500; color: var(--color-foreground); }
.dropdown { display: none; position: absolute; top: 100%; right: 0; background: var(--color-popover); border: 1px solid var(--color-border); border-radius: 0.5rem; padding: 0.5rem; min-width: 10rem; z-index: 10; }
.dropdown-item { display: block; width: 100%; padding: 0.5rem 0.75rem; font-size: 0.875rem; border: none; background: none; cursor: pointer; border-radius: 0.25rem; text-align: left; }
.dropdown-item.danger { color: var(--color-destructive); }
.content { flex: 1; overflow: auto; padding: 1.5rem; }
</style>
