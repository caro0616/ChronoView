import type { TaskInterface } from '@/interfaces/TaskInterface'
import { generateId } from '@/utils/timeUtils'

export class TaskService {
  startTimer(task: TaskInterface): TaskInterface {
    return {
      ...task,
      isRunning: true,
      lastStarted: Date.now(),
    }
  }

  stopTimer(task: TaskInterface): TaskInterface {
    const elapsed = task.lastStarted
      ? Math.floor((Date.now() - task.lastStarted) / 1000)
      : 0
    return {
      ...task,
      isRunning: false,
      totalTime: task.totalTime + elapsed,
      lastStarted: null,
    }
  }

  toggleTask(taskId: string, tasks: TaskInterface[]): TaskInterface[] {
    return tasks.map((task) => {
      if (task.id === taskId) {
        return task.isRunning ? this.stopTimer(task) : this.startTimer(task)
      }
      if (task.isRunning) {
        return this.stopTimer(task)
      }
      return task
    })
  }

  createTask(data: Omit<TaskInterface, 'id' | 'totalTime' | 'isRunning' | 'lastStarted'>): TaskInterface {
    return {
      ...data,
      id: generateId(),
      totalTime: 0,
      isRunning: false,
      lastStarted: null,
    }
  }

  updateTask(taskId: string, data: Partial<TaskInterface>, tasks: TaskInterface[]): TaskInterface[] {
    return tasks.map((task) => (task.id === taskId ? { ...task, ...data } : task))
  }

  deleteTask(taskId: string, tasks: TaskInterface[]): TaskInterface[] {
    return tasks.filter((task) => task.id !== taskId)
  }

  getLiveTime(task: TaskInterface): number {
    if (!task.isRunning || !task.lastStarted) return task.totalTime
    return task.totalTime + Math.floor((Date.now() - task.lastStarted) / 1000)
  }
}
