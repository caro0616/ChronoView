export interface GoalInterface {
  id: string
  taskId: string
  targetHours: number
  period: 'weekly' | 'monthly'
  currentHours: number
}
