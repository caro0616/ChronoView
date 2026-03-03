import type { GoalInterface } from '@/interfaces/GoalInterface'
import { generateId } from '@/utils/timeUtils'

export class GoalService {
  checkProgress(goal: GoalInterface): number {
    return Math.min((goal.currentHours / goal.targetHours) * 100, 100)
  }

  isCompleted(goal: GoalInterface): boolean {
    return goal.currentHours >= goal.targetHours
  }

  createGoal(taskId: string, targetHours: number, period: 'weekly' | 'monthly'): GoalInterface {
    return {
      id: generateId(),
      taskId,
      targetHours,
      period,
      currentHours: 0,
    }
  }

  updateGoal(goalId: string, data: Partial<GoalInterface>, goals: GoalInterface[]): GoalInterface[] {
    return goals.map((goal) => (goal.id === goalId ? { ...goal, ...data } : goal))
  }

  deleteGoal(goalId: string, goals: GoalInterface[]): GoalInterface[] {
    return goals.filter((goal) => goal.id !== goalId)
  }

  calculateOverallProgress(goals: GoalInterface[]): number {
    if (goals.length === 0) return 0
    const total = goals.reduce((acc, goal) => acc + Math.min(goal.currentHours / goal.targetHours, 1), 0)
    return total / goals.length
  }
}
