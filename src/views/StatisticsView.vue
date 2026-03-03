<script setup lang="ts">
import { computed } from 'vue'
import { mockTasks, mockDailyStats } from '@/utils/mockData'
import { formatTimeShort, formatHours } from '@/utils/timeUtils'
import type { TaskInterface } from '@/interfaces/TaskInterface'

const CIRCUMFERENCE = 2 * Math.PI * 70

const totalTime = computed<number>(() => mockTasks.reduce((acc, task) => acc + task.totalTime, 0))
const weeklyTotal = computed<number>(() => mockDailyStats.reduce((acc, day) => acc + day.totalTime, 0))
const avgDailyTime = computed<number>(() => weeklyTotal.value / 7)
const mostProductiveDay = computed(() =>
  mockDailyStats.reduce((max, day) => (day.totalTime > max.totalTime ? day : max))
)
const sortedTasks = computed(() => [...mockTasks].sort((a, b) => b.totalTime - a.totalTime))

interface DonutSegment {
  task: TaskInterface
  dashArray: string
  dashOffset: number
}

const donutSegments = computed<DonutSegment[]>(() => {
  let cumulativeFraction = 0
  return sortedTasks.value.map((task) => {
    const fraction = task.totalTime / totalTime.value
    const dashArray = `${fraction * CIRCUMFERENCE} ${CIRCUMFERENCE}`
    const dashOffset = CIRCUMFERENCE - cumulativeFraction * CIRCUMFERENCE
    cumulativeFraction += fraction
    return { task, dashArray, dashOffset }
  })
})

const weeklyBarData = computed(() => {
  const maxTime = Math.max(...mockDailyStats.map((d) => d.totalTime))
  return mockDailyStats.map((day) => ({
    day: new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }),
    totalHours: day.totalTime / 3600,
    heightPct: (day.totalTime / maxTime) * 100,
  }))
})
</script>

<template>
  <div class="statistics">
    <div class="page-header">
      <h1>Statistics</h1>
      <p>Analyze how you spend your time</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-header"><span class="stat-label">This Week</span><span>📅</span></div>
        <div class="stat-value primary">{{ formatHours(weeklyTotal) }}</div>
        <div class="stat-sub">Total tracked</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><span class="stat-label">Daily Average</span><span>⏰</span></div>
        <div class="stat-value">{{ formatHours(avgDailyTime) }}</div>
        <div class="stat-sub">Per day</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><span class="stat-label">Most Productive</span><span>📈</span></div>
        <div class="stat-value">{{ new Date(mostProductiveDay.date).toLocaleDateString('en-US', { weekday: 'short' }) }}</div>
        <div class="stat-sub">{{ formatHours(mostProductiveDay.totalTime) }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><span class="stat-label">Tasks Tracked</span><span>🎯</span></div>
        <div class="stat-value">{{ mockTasks.length }}</div>
        <div class="stat-sub">Active tasks</div>
      </div>
    </div>

    <div class="charts-grid">
      <div class="chart-card">
        <h3>Time Distribution</h3>
        <div class="donut-container">
          <svg viewBox="0 0 200 200" class="donut-svg">
            <circle cx="100" cy="100" r="70" fill="none" stroke="var(--color-secondary)" stroke-width="30" />
            <circle
              v-for="segment in donutSegments"
              :key="segment.task.id"
              cx="100" cy="100" r="70"
              fill="none"
              :stroke="segment.task.color"
              stroke-width="30"
              :stroke-dasharray="segment.dashArray"
              :stroke-dashoffset="segment.dashOffset"
              transform="rotate(-90 100 100)"
            />
            <text x="100" y="95" text-anchor="middle" fill="var(--color-muted-foreground)" font-size="11">Total</text>
            <text x="100" y="115" text-anchor="middle" fill="var(--color-card-foreground)" font-size="15" font-weight="700">
              {{ formatTimeShort(totalTime) }}
            </text>
          </svg>
        </div>
        <div class="legend">
          <div v-for="task in sortedTasks" :key="task.id" class="legend-item">
            <span class="legend-dot" :style="{ backgroundColor: task.color }" />
            <span class="legend-name">{{ task.name }}</span>
            <span class="legend-time">{{ formatTimeShort(task.totalTime) }}</span>
          </div>
        </div>
      </div>

      <div class="chart-card">
        <h3>Task Breakdown</h3>
        <div class="breakdown-list">
          <div v-for="task in sortedTasks" :key="task.id" class="breakdown-item">
            <div class="breakdown-header">
              <div class="breakdown-name">
                <span class="task-dot" :style="{ backgroundColor: task.color }" />
                <span>{{ task.name }}</span>
              </div>
              <div class="breakdown-right">
                <span>{{ formatTimeShort(task.totalTime) }}</span>
                <span class="pct">{{ ((task.totalTime / totalTime) * 100).toFixed(1) }}%</span>
              </div>
            </div>
            <div class="bar-track">
              <div class="bar-fill" :style="{ width: ((task.totalTime / totalTime) * 100) + '%', backgroundColor: task.color }" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="chart-card">
      <h3>Weekly Activity</h3>
      <div class="bar-chart">
        <div v-for="day in weeklyBarData" :key="day.day" class="bar-col">
          <span class="bar-value-top">{{ day.totalHours.toFixed(1) }}h</span>
          <div class="bar-wrapper">
            <div class="bar" :style="{ height: day.heightPct + '%' }" />
          </div>
          <span class="bar-label">{{ day.day }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.statistics { display: flex; flex-direction: column; gap: 1.5rem; }
.page-header h1 { font-size: 1.5rem; font-weight: 700; color: var(--color-foreground); margin: 0; }
.page-header p { color: var(--color-muted-foreground); font-size: 0.875rem; }
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; }
.stat-card { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; padding: 1.25rem; }
.stat-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
.stat-label { font-size: 0.8rem; color: var(--color-muted-foreground); font-weight: 500; }
.stat-value { font-size: 1.5rem; font-weight: 700; color: var(--color-card-foreground); }
.stat-value.primary { color: var(--color-primary); }
.stat-sub { font-size: 0.75rem; color: var(--color-muted-foreground); margin-top: 0.25rem; }
.charts-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
.chart-card { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; padding: 1.5rem; }
.chart-card h3 { font-size: 1rem; font-weight: 600; color: var(--color-card-foreground); margin: 0 0 1.25rem; }
.donut-container { display: flex; justify-content: center; margin-bottom: 1rem; }
.donut-svg { width: 160px; height: 160px; }
.legend { display: flex; flex-direction: column; gap: 0.5rem; }
.legend-item { display: flex; align-items: center; gap: 0.5rem; font-size: 0.875rem; }
.legend-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.legend-name { flex: 1; color: var(--color-card-foreground); }
.legend-time { color: var(--color-muted-foreground); font-size: 0.8rem; }
.breakdown-list { display: flex; flex-direction: column; gap: 1rem; }
.breakdown-item { display: flex; flex-direction: column; gap: 0.375rem; }
.breakdown-header { display: flex; justify-content: space-between; align-items: center; font-size: 0.875rem; }
.breakdown-name { display: flex; align-items: center; gap: 0.5rem; color: var(--color-card-foreground); }
.task-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.breakdown-right { display: flex; gap: 0.5rem; color: var(--color-muted-foreground); align-items: center; }
.pct { font-size: 0.75rem; }
.bar-track { height: 0.5rem; background: var(--color-secondary); border-radius: 9999px; overflow: hidden; }
.bar-fill { height: 100%; border-radius: 9999px; transition: width 0.4s; }
.bar-chart { display: flex; align-items: flex-end; gap: 0.5rem; height: 200px; }
.bar-col { display: flex; flex-direction: column; align-items: center; flex: 1; height: 100%; justify-content: flex-end; gap: 0.25rem; }
.bar-value-top { font-size: 0.65rem; color: var(--color-muted-foreground); }
.bar-wrapper { flex: 1; width: 100%; display: flex; align-items: flex-end; max-height: 160px; }
.bar { width: 100%; background: var(--color-primary); border-radius: 0.25rem 0.25rem 0 0; min-height: 4px; transition: height 0.3s; opacity: 0.85; }
.bar:hover { opacity: 1; }
.bar-label { font-size: 0.75rem; color: var(--color-muted-foreground); }
</style>
