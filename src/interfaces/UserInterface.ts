export interface CategoryTimeInterface {
  category: string
  color: string
  time: number
}

export interface UserInterface {
  id: string
  name: string
  email: string
  role: 'user' | 'admin'
  createdAt: string
  totalTrackedTime: number
  tasksCount: number
  categoryBreakdown?: CategoryTimeInterface[]
}
