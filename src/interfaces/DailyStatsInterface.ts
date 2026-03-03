export interface TaskBreakdownInterface {
  taskId: string
  taskName: string
  color: string
  time: number
}

export interface DailyStatsInterface {
  date: string
  totalTime: number
  taskBreakdown: TaskBreakdownInterface[]
}
