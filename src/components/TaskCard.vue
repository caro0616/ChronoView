<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import type { TaskInterface } from '@/interfaces/TaskInterface'
import { formatTime } from '@/utils/timeUtils'
import { useTaskStore } from '@/stores/taskStore'

const props = defineProps<{ task: TaskInterface }>()
const emit = defineEmits<{
  edit: [task: TaskInterface]
  delete: [taskId: string]
}>()

const taskStore = useTaskStore()
const displayTime = ref(formatTime(taskStore.getLiveTime(props.task)))

let interval: ReturnType<typeof setInterval> | null = null

function startInterval(): void {
  interval = setInterval(() => {
    displayTime.value = formatTime(taskStore.getLiveTime(props.task))
  }, 1000)
}

function stopInterval(): void {
  if (interval) {
    clearInterval(interval)
    interval = null
  }
}

if (props.task.isRunning) startInterval()

function handleToggle(): void {
  taskStore.toggleTask(props.task.id)
  if (props.task.isRunning) {
    stopInterval()
  } else {
    startInterval()
  }
}

onUnmounted(() => stopInterval())
</script>

<template>
  <div class="task-card" :class="{ running: task.isRunning }">
    <div class="task-color-bar" :style="{ backgroundColor: task.color }" />
    <div class="task-info">
      <div class="task-header">
        <div class="task-name-group">
          <span class="task-dot" :style="{ backgroundColor: task.color }" />
          <div>
            <p class="task-name">{{ task.name }}</p>
            <p class="task-category">{{ task.category }}</p>
          </div>
        </div>
        <div class="task-actions">
          <span class="task-time">{{ displayTime }}</span>
          <button class="btn-icon" @click="emit('edit', task)" title="Edit">✏️</button>
          <button class="btn-icon btn-danger" @click="emit('delete', task.id)" title="Delete">🗑️</button>
          <button
            class="btn-toggle"
            :class="{ active: task.isRunning }"
            :style="task.isRunning ? { backgroundColor: task.color } : {}"
            @click="handleToggle"
          >
            {{ task.isRunning ? '⏸ Stop' : '▶ Start' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.task-card {
  display: flex;
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  overflow: hidden;
  transition: border-color 0.2s;
}
.task-card.running {
  border-color: var(--color-primary);
}
.task-color-bar {
  width: 4px;
  flex-shrink: 0;
}
.task-info {
  flex: 1;
  padding: 1rem;
}
.task-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}
.task-name-group {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.task-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}
.task-name {
  font-weight: 600;
  color: var(--color-card-foreground);
  margin: 0;
}
.task-category {
  font-size: 0.75rem;
  color: var(--color-muted-foreground);
  margin: 0;
}
.task-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.task-time {
  font-family: monospace;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-card-foreground);
  min-width: 5rem;
  text-align: right;
}
.btn-icon {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 0.25rem;
  opacity: 0.6;
  transition: opacity 0.2s;
}
.btn-icon:hover { opacity: 1; }
.btn-danger:hover { color: var(--color-destructive); }
.btn-toggle {
  padding: 0.4rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  background: var(--color-secondary);
  color: var(--color-secondary-foreground);
  transition: all 0.2s;
}
.btn-toggle.active {
  color: #fff;
  border-color: transparent;
}
</style>
