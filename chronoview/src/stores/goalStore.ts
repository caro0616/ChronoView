import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { GoalInterface } from '@/interfaces/GoalInterface'
import { GoalService } from '@/services/GoalService'
import { mockGoals } from '@/utils/mockData'

const goalService = new GoalService()

export const useGoalStore = defineStore('goal', () => {
  const goals = ref<GoalInterface[]>([...mockGoals])

  const completedGoals = computed<GoalInterface[]>(() =>
    goals.value.filter((goal) => goalService.isCompleted(goal))
  )

  const overallProgress = computed<number>(() =>
    goalService.calculateOverallProgress(goals.value)
  )

  function addGoal(taskId: string, targetHours: number, period: 'weekly' | 'monthly'): void {
    goals.value = [...goals.value, goalService.createGoal(taskId, targetHours, period)]
  }

  function updateGoal(goalId: string, data: Partial<GoalInterface>): void {
    goals.value = goalService.updateGoal(goalId, data, goals.value)
  }

  function deleteGoal(goalId: string): void {
    goals.value = goalService.deleteGoal(goalId, goals.value)
  }

  function getProgress(goal: GoalInterface): number {
    return goalService.checkProgress(goal)
  }

  function isCompleted(goal: GoalInterface): boolean {
    return goalService.isCompleted(goal)
  }

  return { goals, completedGoals, overallProgress, addGoal, updateGoal, deleteGoal, getProgress, isCompleted }
})
