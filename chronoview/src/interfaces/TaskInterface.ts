export interface TaskInterface {
  id: string
  name: string
  color: string
  totalTime: number
  isRunning: boolean
  lastStarted: number | null
  category: string
}
