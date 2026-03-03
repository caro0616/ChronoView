<script setup lang="ts">
import { ref, computed } from 'vue'
import type { UserInterface } from '@/interfaces/UserInterface'
import { mockUsers } from '@/utils/mockData'
import { formatHours } from '@/utils/timeUtils'

const users = ref<UserInterface[]>([...mockUsers])
const searchQuery = ref('')
const selectedUser = ref<UserInterface | null>(null)
const viewDialogOpen = ref(false)
const deleteDialogOpen = ref(false)

const filteredUsers = computed<UserInterface[]>(() =>
  users.value.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
)

function getInitials(name: string): string {
  return name.split(' ').map((n) => n[0]).join('')
}

function toggleRole(userId: string): void {
  users.value = users.value.map((u) =>
    u.id === userId ? { ...u, role: u.role === 'admin' ? 'user' : 'admin' } : u
  )
}

function openViewDialog(user: UserInterface): void {
  selectedUser.value = user
  viewDialogOpen.value = true
}

function openDeleteDialog(user: UserInterface): void {
  selectedUser.value = user
  deleteDialogOpen.value = true
}

function handleDelete(): void {
  if (!selectedUser.value) return
  users.value = users.value.filter((u) => u.id !== selectedUser.value!.id)
  deleteDialogOpen.value = false
  selectedUser.value = null
}
</script>

<template>
  <div class="users-page">
    <div class="page-header">
      <h1>User Management</h1>
      <p>Manage and monitor all registered users</p>
    </div>

    <!-- Search -->
    <div class="search-card">
      <input
        v-model="searchQuery"
        placeholder="🔍 Search users by name or email..."
        class="search-input"
      />
    </div>

    <!-- Table -->
    <div class="table-card">
      <div class="table-title">All Users ({{ filteredUsers.length }})</div>
      <div class="table-wrapper">
        <table class="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Joined</th>
              <th class="right">Time Tracked</th>
              <th class="right">Tasks</th>
              <th class="right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in filteredUsers" :key="user.id">
              <td>
                <div class="user-cell">
                  <div class="user-avatar">{{ getInitials(user.name) }}</div>
                  <div>
                    <p class="user-name">{{ user.name }}</p>
                    <p class="user-email">{{ user.email }}</p>
                  </div>
                </div>
              </td>
              <td>
                <span class="badge" :class="user.role === 'admin' ? 'badge-admin' : 'badge-user'">
                  {{ user.role === 'admin' ? '🛡' : '👤' }} {{ user.role }}
                </span>
              </td>
              <td class="muted">{{ new Date(user.createdAt).toLocaleDateString() }}</td>
              <td class="right mono">{{ formatHours(user.totalTrackedTime) }}</td>
              <td class="right">{{ user.tasksCount }}</td>
              <td class="right">
                <div class="action-group">
                  <button class="btn-sm" @click="openViewDialog(user)">👁 View</button>
                  <button class="btn-sm" @click="toggleRole(user.id)">{{ user.role === 'admin' ? 'Remove Admin' : 'Make Admin' }}</button>
                  <button class="btn-sm danger" @click="openDeleteDialog(user)">🗑</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- View Dialog -->
    <Teleport to="body">
      <div v-if="viewDialogOpen && selectedUser" class="dialog-overlay" @click.self="viewDialogOpen = false">
        <div class="dialog">
          <h2>User Details</h2>
          <div class="user-detail-header">
            <div class="user-avatar large">{{ getInitials(selectedUser.name) }}</div>
            <div>
              <p class="detail-name">{{ selectedUser.name }}</p>
              <p class="detail-email">{{ selectedUser.email }}</p>
            </div>
          </div>
          <div class="detail-grid">
            <div class="detail-box">
              <p class="detail-label">Role</p>
              <p class="detail-value">{{ selectedUser.role }}</p>
            </div>
            <div class="detail-box">
              <p class="detail-label">Joined</p>
              <p class="detail-value">{{ new Date(selectedUser.createdAt).toLocaleDateString() }}</p>
            </div>
            <div class="detail-box">
              <p class="detail-label">Time Tracked</p>
              <p class="detail-value primary">{{ formatHours(selectedUser.totalTrackedTime) }}</p>
            </div>
            <div class="detail-box">
              <p class="detail-label">Tasks Created</p>
              <p class="detail-value">{{ selectedUser.tasksCount }}</p>
            </div>
          </div>
          <div class="dialog-footer">
            <button class="btn-secondary" @click="viewDialogOpen = false">Close</button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Delete Dialog -->
    <Teleport to="body">
      <div v-if="deleteDialogOpen && selectedUser" class="dialog-overlay" @click.self="deleteDialogOpen = false">
        <div class="dialog">
          <h2>Delete User</h2>
          <p class="dialog-desc">Are you sure you want to delete <strong>{{ selectedUser.name }}</strong>? This action cannot be undone.</p>
          <div class="dialog-footer">
            <button class="btn-secondary" @click="deleteDialogOpen = false">Cancel</button>
            <button class="btn-danger" @click="handleDelete">Delete</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.users-page { display: flex; flex-direction: column; gap: 1.5rem; }
.page-header h1 { font-size: 1.5rem; font-weight: 700; color: var(--color-foreground); margin: 0; }
.page-header p { color: var(--color-muted-foreground); font-size: 0.875rem; margin: 0; }
.search-card { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; padding: 1.25rem; }
.search-input { width: 100%; padding: 0.5rem 0.75rem; background: var(--color-input); border: 1px solid var(--color-border); border-radius: 0.5rem; color: var(--color-foreground); font-size: 0.875rem; box-sizing: border-box; }
.table-card { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; padding: 1.5rem; }
.table-title { font-size: 1rem; font-weight: 600; color: var(--color-card-foreground); margin-bottom: 1rem; }
.table-wrapper { overflow-x: auto; }
.table { width: 100%; border-collapse: collapse; }
.table th { text-align: left; padding: 0.75rem; font-size: 0.8rem; color: var(--color-muted-foreground); font-weight: 500; border-bottom: 1px solid var(--color-border); }
.table td { padding: 0.75rem; border-bottom: 1px solid var(--color-border); }
.table tr:last-child td { border-bottom: none; }
.right { text-align: right; }
.mono { font-family: monospace; }
.muted { color: var(--color-muted-foreground); font-size: 0.875rem; }
.user-cell { display: flex; align-items: center; gap: 0.75rem; }
.user-avatar { width: 2.25rem; height: 2.25rem; background: var(--color-secondary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; font-weight: 600; color: var(--color-secondary-foreground); flex-shrink: 0; }
.user-avatar.large { width: 4rem; height: 4rem; font-size: 1.25rem; }
.user-name { font-size: 0.875rem; font-weight: 500; color: var(--color-card-foreground); margin: 0; }
.user-email { font-size: 0.8rem; color: var(--color-muted-foreground); margin: 0; }
.badge { font-size: 0.75rem; font-weight: 500; padding: 0.2rem 0.6rem; border-radius: 0.25rem; }
.badge-admin { background: rgba(101,196,130,0.15); color: var(--color-primary); }
.badge-user { background: var(--color-secondary); color: var(--color-secondary-foreground); }
.action-group { display: flex; gap: 0.5rem; justify-content: flex-end; flex-wrap: wrap; }
.btn-sm { padding: 0.3rem 0.6rem; font-size: 0.75rem; background: var(--color-secondary); color: var(--color-secondary-foreground); border: 1px solid var(--color-border); border-radius: 0.375rem; cursor: pointer; white-space: nowrap; }
.btn-sm.danger { color: var(--color-destructive); }
.btn-sm:hover { opacity: 0.8; }
.btn-secondary { padding: 0.5rem 1.25rem; background: var(--color-secondary); color: var(--color-secondary-foreground); border: 1px solid var(--color-border); border-radius: 0.5rem; font-size: 0.875rem; cursor: pointer; }
.btn-danger { padding: 0.5rem 1.25rem; background: var(--color-destructive); color: #fff; border: none; border-radius: 0.5rem; font-size: 0.875rem; cursor: pointer; }

/* Dialog */
.dialog-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center; z-index: 100; }
.dialog { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; padding: 1.5rem; width: 100%; max-width: 30rem; display: flex; flex-direction: column; gap: 1rem; }
.dialog h2 { font-size: 1.25rem; font-weight: 600; color: var(--color-card-foreground); margin: 0; }
.dialog-desc { color: var(--color-muted-foreground); font-size: 0.9rem; margin: 0; }
.user-detail-header { display: flex; align-items: center; gap: 1rem; }
.detail-name { font-size: 1.1rem; font-weight: 600; color: var(--color-foreground); margin: 0; }
.detail-email { color: var(--color-muted-foreground); font-size: 0.875rem; margin: 0; }
.detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.detail-box { background: var(--color-secondary); border-radius: 0.5rem; padding: 1rem; }
.detail-label { font-size: 0.8rem; color: var(--color-muted-foreground); margin: 0 0 0.25rem; }
.detail-value { font-size: 1.1rem; font-weight: 600; color: var(--color-foreground); margin: 0; text-transform: capitalize; }
.detail-value.primary { color: var(--color-primary); }
.dialog-footer { display: flex; justify-content: flex-end; gap: 0.75rem; }
</style>
