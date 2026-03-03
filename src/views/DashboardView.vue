<script setup lang="ts">
import { ref, computed } from 'vue'
import type { TaskInterface } from '@/interfaces/TaskInterface'
import { useTaskStore } from '@/stores/taskStore'
import { formatTimeShort } from '@/utils/timeUtils'
import TaskCard from '@/components/TaskCard.vue'
import AddTaskDialog from '@/components/AddTaskDialog.vue'

const taskStore = useTaskStore()
const dialogOpen = ref(false)
const editingTask = ref<TaskInterface | null>(null)

const totalTimeToday = computed<number>(() =>
  taskStore.tasks.reduce((acc, task) => acc + taskStore.getLiveTime(task), 0)
)

function handleEdit(task: TaskInterface): void {
  editingTask.value = task
  dialogOpen.value = true
}

function handleDelete(taskId: string): void {
  taskStore.deleteTask(taskId)
}

function handleSave(data: Omit<TaskInterface, 'id' | 'totalTime' | 'isRunning' | 'lastStarted'>): void {
  if (editingTask.value) {
    taskStore.updateTask(editingTask.value.id, data)
    editingTask.value = null
  } else {
    taskStore.addTask(data)
  }
}

function openAddDialog(): void {
  editingTask.value = null
  dialogOpen.value = true
}
</script>

<template>
  <div class="dashboard">
    <!-- Header -->
    <div class="page-header">
      <div>
        <h1>Time Tracker</h1>
        <p>Track your time and boost productivity</p>
      </div>
      <button class="btn-primary" @click="openAddDialog">+ Add Task</button>
    </div>

    <!-- Stats -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Total Time Today</span>
          <span class="stat-icon primary">⏰</span>
        </div>
        <div class="stat-value">{{ formatTimeShort(totalTimeToday) }}</div>
        <div class="stat-sub">Across all tasks</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Currently Tracking</span>
          <span class="stat-icon accent">📡</span>
        </div>
        <div class="stat-value">{{ taskStore.runningTask?.name ?? 'None' }}</div>
        <div class="stat-sub">{{ taskStore.runningTask ? 'Timer running' : 'Start a task to track' }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Tasks Tracked</span>
          <span class="stat-icon yellow">⚡</span>
        </div>
        <div class="stat-value">{{ taskStore.tasksTrackedToday }} / {{ taskStore.tasks.length }}</div>
        <div class="stat-sub">Tasks with time logged</div>
      </div>
    </div>

    <!-- Tasks -->
    <div class="tasks-section">
      <h2>Your Tasks</h2>
      <div v-if="taskStore.tasks.length === 0" class="empty-state">
        <span class="empty-icon">⏰</span>
        <p>No tasks yet. Add your first task to start tracking time.</p>
        <button class="btn-outline" @click="openAddDialog">+ Add Task</button>
      </div>
      <div v-else class="tasks-list">
        <TaskCard
          v-for="task in taskStore.tasks"
          :key="task.id"
          :task="task"
          @edit="handleEdit"
          @delete="handleDelete"
        />
      </div>
    </div>

    <AddTaskDialog
      v-model:open="dialogOpen"
      :edit-task="editingTask"
      @save="handleSave"
    />
  </div>
</template>

<style scoped>
.dashboard { display: flex; flex-direction: column; gap: 1.5rem; }
.page-header { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem; }
.page-header h1 { font-size: 1.5rem; font-weight: 700; color: var(--color-foreground); margin: 0; }
.page-header p { color: var(--color-muted-foreground); margin: 0; font-size: 0.875rem; }
.btn-primary { padding: 0.5rem 1.25rem; background: var(--color-primary); color: var(--color-primary-foreground); border: none; border-radius: 0.5rem; font-size: 0.875rem; font-weight: 500; cursor: pointer; }
.btn-outline { padding: 0.5rem 1.25rem; background: none; border: 1px solid var(--color-border); color: var(--color-foreground); border-radius: 0.5rem; font-size: 0.875rem; cursor: pointer; margin-top: 0.75rem; }
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; }
.stat-card { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; padding: 1.25rem; }
.stat-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
.stat-label { font-size: 0.8rem; font-weight: 500; color: var(--color-muted-foreground); }
.stat-icon { font-size: 1rem; }
.stat-value { font-size: 1.5rem; font-weight: 700; color: var(--color-card-foreground); }
.stat-sub { font-size: 0.75rem; color: var(--color-muted-foreground); margin-top: 0.25rem; }
.tasks-section { display: flex; flex-direction: column; gap: 0.75rem; }
.tasks-section h2 { font-size: 1.1rem; font-weight: 600; color: var(--color-foreground); margin: 0; }
.empty-state { background: var(--color-card); border: 1px dashed var(--color-border); border-radius: 0.75rem; padding: 3rem; text-align: center; }
.empty-icon { font-size: 3rem; display: block; opacity: 0.3; margin-bottom: 1rem; }
.empty-state p { color: var(--color-muted-foreground); margin: 0; }
.tasks-list { display: flex; flex-direction: column; gap: 0.75rem; }
</style>
