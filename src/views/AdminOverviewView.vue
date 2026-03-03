<script setup lang="ts">
import { computed } from 'vue'
import { mockUsers } from '@/utils/mockData'
import { formatHours } from '@/utils/timeUtils'

const totalUsers = computed<number>(() => mockUsers.length)
const totalTrackedTime = computed<number>(() => mockUsers.reduce((acc, u) => acc + u.totalTrackedTime, 0))
const avgTimePerUser = computed<number>(() => totalTrackedTime.value / totalUsers.value)
const activeUsers = computed<number>(() => mockUsers.filter((u) => u.totalTrackedTime > 100000).length)

const topUsers = computed(() =>
  [...mockUsers].sort((a, b) => b.totalTrackedTime - a.totalTrackedTime).slice(0, 5)
)

const recentActivity = [
  { user: 'Jane Smith', action: "Started tracking 'Study'", time: '2 min ago' },
  { user: 'Mike Johnson', action: "Completed goal: Work 40h/week", time: '15 min ago' },
  { user: 'Sarah Wilson', action: "Created new task 'Meditation'", time: '1 hour ago' },
  { user: 'Alex Brown', action: "Started tracking 'Exercise'", time: '2 hours ago' },
  { user: 'John Doe', action: 'Updated goal settings', time: '3 hours ago' },
]

function getInitials(name: string): string {
  return name.split(' ').map((n) => n[0]).join('')
}
</script>

<template>
  <div class="overview">
    <div class="page-header">
      <h1>Admin Overview</h1>
      <p>Monitor platform usage and user activity</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-header"><span class="stat-label">Total Users</span><span>👥</span></div>
        <div class="stat-value">{{ totalUsers }}</div>
        <div class="stat-sub">+12% from last month</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><span class="stat-label">Total Time Tracked</span><span>⏰</span></div>
        <div class="stat-value">{{ formatHours(totalTrackedTime) }}</div>
        <div class="stat-sub">Across all users</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><span class="stat-label">Avg. Time/User</span><span>📈</span></div>
        <div class="stat-value">{{ formatHours(avgTimePerUser) }}</div>
        <div class="stat-sub">Per registered user</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><span class="stat-label">Active Users</span><span>📡</span></div>
        <div class="stat-value">{{ activeUsers }}</div>
        <div class="stat-sub">Last 7 days</div>
      </div>
    </div>

    <div class="two-cols">
      <!-- Recent Activity -->
      <div class="panel">
        <h3>Recent Activity</h3>
        <div class="activity-list">
          <div v-for="(activity, i) in recentActivity" :key="i" class="activity-item">
            <div class="activity-avatar">{{ getInitials(activity.user) }}</div>
            <div class="activity-info">
              <p class="activity-user">{{ activity.user }}</p>
              <p class="activity-action">{{ activity.action }}</p>
            </div>
            <span class="activity-time">{{ activity.time }}</span>
          </div>
        </div>
      </div>

      <!-- Top Users -->
      <div class="panel">
        <h3>Top Users by Time</h3>
        <div class="top-users">
          <div v-for="(user, i) in topUsers" :key="user.id" class="top-user-row">
            <span class="rank" :class="['rank-' + (i + 1)]">{{ i + 1 }}</span>
            <div class="top-user-info">
              <p class="top-user-name">{{ user.name }}</p>
              <p class="top-user-email">{{ user.email }}</p>
            </div>
            <span class="top-user-time">{{ formatHours(user.totalTrackedTime) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overview { display: flex; flex-direction: column; gap: 1.5rem; }
.page-header h1 { font-size: 1.5rem; font-weight: 700; color: var(--color-foreground); margin: 0; }
.page-header p { color: var(--color-muted-foreground); font-size: 0.875rem; margin: 0; }
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; }
.stat-card { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; padding: 1.25rem; }
.stat-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
.stat-label { font-size: 0.8rem; color: var(--color-muted-foreground); font-weight: 500; }
.stat-value { font-size: 1.5rem; font-weight: 700; color: var(--color-card-foreground); }
.stat-sub { font-size: 0.75rem; color: var(--color-muted-foreground); margin-top: 0.25rem; }
.two-cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
.panel { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; padding: 1.5rem; }
.panel h3 { font-size: 1rem; font-weight: 600; color: var(--color-card-foreground); margin: 0 0 1.25rem; }
.activity-list { display: flex; flex-direction: column; gap: 1rem; }
.activity-item { display: flex; align-items: flex-start; gap: 0.75rem; padding-bottom: 1rem; border-bottom: 1px solid var(--color-border); }
.activity-item:last-child { border-bottom: none; padding-bottom: 0; }
.activity-avatar { width: 2rem; height: 2rem; background: var(--color-secondary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 600; color: var(--color-secondary-foreground); flex-shrink: 0; }
.activity-info { flex: 1; min-width: 0; }
.activity-user { font-size: 0.875rem; font-weight: 500; color: var(--color-card-foreground); margin: 0; }
.activity-action { font-size: 0.8rem; color: var(--color-muted-foreground); margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.activity-time { font-size: 0.75rem; color: var(--color-muted-foreground); flex-shrink: 0; }
.top-users { display: flex; flex-direction: column; gap: 1rem; }
.top-user-row { display: flex; align-items: center; gap: 0.75rem; }
.rank { width: 1.5rem; height: 1.5rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: 700; flex-shrink: 0; }
.rank-1 { background: hsl(50, 70%, 55%); color: #000; }
.rank-2 { background: var(--color-muted-foreground); color: var(--color-foreground); }
.rank-3 { background: hsl(30, 60%, 50%); color: #fff; }
.rank-4, .rank-5 { background: var(--color-secondary); color: var(--color-secondary-foreground); }
.top-user-info { flex: 1; min-width: 0; }
.top-user-name { font-size: 0.875rem; font-weight: 500; color: var(--color-card-foreground); margin: 0; }
.top-user-email { font-size: 0.75rem; color: var(--color-muted-foreground); margin: 0; }
.top-user-time { font-size: 0.875rem; font-weight: 600; color: var(--color-primary); font-family: monospace; }
</style>
