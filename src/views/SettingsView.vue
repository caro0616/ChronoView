<script setup lang="ts">
import { ref } from 'vue'

const name = ref('John Doe')
const email = ref('john@example.com')
const notifications = ref({ email: true, goalReminders: true, weeklyReport: false })

function handleSave(): void {
  // In production: call API to update user profile
}
</script>

<template>
  <div class="settings">
    <div class="page-header">
      <h1>Settings</h1>
      <p>Manage your account preferences</p>
    </div>

    <!-- Profile -->
    <div class="settings-card">
      <div class="card-header">
        <span>👤</span>
        <div>
          <h2>Profile</h2>
          <p>Update your personal information</p>
        </div>
      </div>
      <div class="form-group">
        <label>Full Name</label>
        <input v-model="name" class="form-input" />
      </div>
      <div class="form-group">
        <label>Email</label>
        <input v-model="email" type="email" class="form-input" />
      </div>
      <button class="btn-primary" @click="handleSave">Save Changes</button>
    </div>

    <!-- Notifications -->
    <div class="settings-card">
      <div class="card-header">
        <span>🔔</span>
        <div>
          <h2>Notifications</h2>
          <p>Configure how you receive notifications</p>
        </div>
      </div>
      <div class="toggle-row">
        <div>
          <p class="toggle-label">Email Notifications</p>
          <p class="toggle-desc">Receive updates via email</p>
        </div>
        <button class="toggle" :class="{ on: notifications.email }" @click="notifications.email = !notifications.email" />
      </div>
      <hr class="divider" />
      <div class="toggle-row">
        <div>
          <p class="toggle-label">Goal Reminders</p>
          <p class="toggle-desc">Get reminded about your goals</p>
        </div>
        <button class="toggle" :class="{ on: notifications.goalReminders }" @click="notifications.goalReminders = !notifications.goalReminders" />
      </div>
      <hr class="divider" />
      <div class="toggle-row">
        <div>
          <p class="toggle-label">Weekly Report</p>
          <p class="toggle-desc">Receive weekly time summary</p>
        </div>
        <button class="toggle" :class="{ on: notifications.weeklyReport }" @click="notifications.weeklyReport = !notifications.weeklyReport" />
      </div>
    </div>

    <!-- Data -->
    <div class="settings-card">
      <div class="card-header">
        <span>⬇️</span>
        <div>
          <h2>Data</h2>
          <p>Export or delete your data</p>
        </div>
      </div>
      <div class="data-row">
        <div>
          <p class="toggle-label">Export Data</p>
          <p class="toggle-desc">Download all your tracked time as CSV</p>
        </div>
        <button class="btn-outline">Export</button>
      </div>
      <hr class="divider" />
      <div class="data-row">
        <div>
          <p class="toggle-label danger-label">Delete Account</p>
          <p class="toggle-desc">Permanently delete your account and data</p>
        </div>
        <button class="btn-danger">🗑 Delete</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.settings { display: flex; flex-direction: column; gap: 1.5rem; max-width: 40rem; }
.page-header h1 { font-size: 1.5rem; font-weight: 700; color: var(--color-foreground); margin: 0; }
.page-header p { color: var(--color-muted-foreground); font-size: 0.875rem; margin: 0; }
.settings-card { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; }
.card-header { display: flex; align-items: center; gap: 0.75rem; }
.card-header span { font-size: 1.25rem; }
.card-header h2 { font-size: 1rem; font-weight: 600; color: var(--color-card-foreground); margin: 0; }
.card-header p { font-size: 0.8rem; color: var(--color-muted-foreground); margin: 0; }
.form-group { display: flex; flex-direction: column; gap: 0.375rem; }
.form-group label { font-size: 0.875rem; font-weight: 500; color: var(--color-card-foreground); }
.form-input { padding: 0.5rem 0.75rem; background: var(--color-input); border: 1px solid var(--color-border); border-radius: 0.5rem; color: var(--color-foreground); font-size: 0.875rem; width: 100%; box-sizing: border-box; }
.btn-primary { padding: 0.5rem 1.25rem; background: var(--color-primary); color: var(--color-primary-foreground); border: none; border-radius: 0.5rem; font-size: 0.875rem; font-weight: 500; cursor: pointer; align-self: flex-start; }
.btn-outline { padding: 0.5rem 1rem; background: none; border: 1px solid var(--color-border); color: var(--color-foreground); border-radius: 0.5rem; font-size: 0.875rem; cursor: pointer; }
.btn-danger { padding: 0.5rem 1rem; background: var(--color-destructive); color: #fff; border: none; border-radius: 0.5rem; font-size: 0.875rem; cursor: pointer; }
.toggle-row, .data-row { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
.toggle-label { font-size: 0.875rem; font-weight: 500; color: var(--color-card-foreground); margin: 0; }
.toggle-desc { font-size: 0.8rem; color: var(--color-muted-foreground); margin: 0; }
.danger-label { color: var(--color-destructive); }
.toggle { width: 2.75rem; height: 1.5rem; border-radius: 9999px; border: none; background: var(--color-secondary); cursor: pointer; position: relative; transition: background 0.2s; flex-shrink: 0; }
.toggle::after { content: ''; position: absolute; width: 1.1rem; height: 1.1rem; background: white; border-radius: 50%; top: 0.2rem; left: 0.2rem; transition: left 0.2s; }
.toggle.on { background: var(--color-primary); }
.toggle.on::after { left: 1.4rem; }
.divider { border: none; border-top: 1px solid var(--color-border); margin: 0; }
</style>
