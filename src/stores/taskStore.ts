import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { TaskInterface } from '@/interfaces/TaskInterface'
import { TaskService } from '@/services/TaskService'
import { mockTasks } from '@/utils/mockData'

const taskService = new TaskService()

export const useTaskStore = defineStore('task', () => {
  const tasks = ref<TaskInterface[]>([...mockTasks])

  const runningTask = computed<TaskInterface | undefined>(() =>
    tasks.value.find((task) => task.isRunning)
  )

  const tasksTrackedToday = computed<number>(() =>
    tasks.value.filter((task) => task.totalTime > 0).length
  )

  function toggleTask(taskId: string): void {
    tasks.value = taskService.toggleTask(taskId, tasks.value)
  }

  function addTask(data: Omit<TaskInterface, 'id' | 'totalTime' | 'isRunning' | 'lastStarted'>): void {
    tasks.value = [...tasks.value, taskService.createTask(data)]
  }

  function updateTask(taskId: string, data: Partial<TaskInterface>): void {
    tasks.value = taskService.updateTask(taskId, data, tasks.value)
  }

  function deleteTask(taskId: string): void {
    tasks.value = taskService.deleteTask(taskId, tasks.value)
  }

  function getLiveTime(task: TaskInterface): number {
    return taskService.getLiveTime(task)
  }

  return { tasks, runningTask, tasksTrackedToday, toggleTask, addTask, updateTask, deleteTask, getLiveTime }
})
