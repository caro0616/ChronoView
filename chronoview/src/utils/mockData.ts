import type { TaskInterface } from '@/interfaces/TaskInterface'
import type { GoalInterface } from '@/interfaces/GoalInterface'
import type { UserInterface } from '@/interfaces/UserInterface'
import type { DailyStatsInterface } from '@/interfaces/DailyStatsInterface'

export const mockTasks: TaskInterface[] = [
  { id: '1', name: 'Work', color: 'hsl(145, 60%, 45%)', totalTime: 14400, isRunning: false, lastStarted: null, category: 'Productivity' },
  { id: '2', name: 'Study', color: 'hsl(200, 60%, 50%)', totalTime: 7200, isRunning: false, lastStarted: null, category: 'Learning' },
  { id: '3', name: 'Exercise', color: 'hsl(50, 70%, 55%)', totalTime: 3600, isRunning: false, lastStarted: null, category: 'Health' },
  { id: '4', name: 'Reading', color: 'hsl(320, 50%, 55%)', totalTime: 5400, isRunning: false, lastStarted: null, category: 'Learning' },
  { id: '5', name: 'Side Project', color: 'hsl(280, 50%, 55%)', totalTime: 10800, isRunning: false, lastStarted: null, category: 'Productivity' },
]

export const mockGoals: GoalInterface[] = [
  { id: '1', taskId: '1', targetHours: 40, period: 'weekly', currentHours: 28 },
  { id: '2', taskId: '2', targetHours: 10, period: 'weekly', currentHours: 6 },
  { id: '3', taskId: '3', targetHours: 5, period: 'weekly', currentHours: 3 },
]

export const mockUsers: UserInterface[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'admin', createdAt: '2024-01-15', totalTrackedTime: 432000, tasksCount: 5, categoryBreakdown: [{ category: 'Productivity', color: 'hsl(145, 60%, 45%)', time: 216000 }, { category: 'Learning', color: 'hsl(200, 60%, 50%)', time: 108000 }, { category: 'Health', color: 'hsl(50, 70%, 55%)', time: 72000 }] },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'user', createdAt: '2024-02-20', totalTrackedTime: 288000, tasksCount: 3, categoryBreakdown: [{ category: 'Productivity', color: 'hsl(145, 60%, 45%)', time: 144000 }, { category: 'Learning', color: 'hsl(200, 60%, 50%)', time: 86400 }] },
  { id: '3', name: 'Mike Johnson', email: 'mike@example.com', role: 'user', createdAt: '2024-03-10', totalTrackedTime: 180000, tasksCount: 4, categoryBreakdown: [{ category: 'Learning', color: 'hsl(200, 60%, 50%)', time: 90000 }, { category: 'Health', color: 'hsl(50, 70%, 55%)', time: 54000 }] },
  { id: '4', name: 'Sarah Wilson', email: 'sarah@example.com', role: 'user', createdAt: '2024-03-25', totalTrackedTime: 144000, tasksCount: 2, categoryBreakdown: [{ category: 'Productivity', color: 'hsl(145, 60%, 45%)', time: 72000 }] },
  { id: '5', name: 'Alex Brown', email: 'alex@example.com', role: 'user', createdAt: '2024-04-01', totalTrackedTime: 72000, tasksCount: 6, categoryBreakdown: [{ category: 'Learning', color: 'hsl(200, 60%, 50%)', time: 36000 }] },
  { id: '6', name: 'Emily Chen', email: 'emily@example.com', role: 'user', createdAt: '2024-04-15', totalTrackedTime: 324000, tasksCount: 7, categoryBreakdown: [{ category: 'Productivity', color: 'hsl(145, 60%, 45%)', time: 162000 }] },
  { id: '7', name: 'David Lee', email: 'david@example.com', role: 'user', createdAt: '2024-05-01', totalTrackedTime: 252000, tasksCount: 4, categoryBreakdown: [{ category: 'Learning', color: 'hsl(200, 60%, 50%)', time: 126000 }] },
  { id: '8', name: 'Maria Garcia', email: 'maria@example.com', role: 'user', createdAt: '2024-05-20', totalTrackedTime: 198000, tasksCount: 5, categoryBreakdown: [{ category: 'Health', color: 'hsl(50, 70%, 55%)', time: 99000 }] },
]

export const mockDailyStats: DailyStatsInterface[] = [
  { date: '2025-01-23', totalTime: 28800, taskBreakdown: [{ taskId: '1', taskName: 'Work', color: 'hsl(145, 60%, 45%)', time: 14400 }, { taskId: '2', taskName: 'Study', color: 'hsl(200, 60%, 50%)', time: 7200 }, { taskId: '3', taskName: 'Exercise', color: 'hsl(50, 70%, 55%)', time: 3600 }, { taskId: '4', taskName: 'Reading', color: 'hsl(320, 50%, 55%)', time: 3600 }] },
  { date: '2025-01-24', totalTime: 25200, taskBreakdown: [{ taskId: '1', taskName: 'Work', color: 'hsl(145, 60%, 45%)', time: 10800 }, { taskId: '5', taskName: 'Side Project', color: 'hsl(280, 50%, 55%)', time: 7200 }, { taskId: '2', taskName: 'Study', color: 'hsl(200, 60%, 50%)', time: 5400 }, { taskId: '3', taskName: 'Exercise', color: 'hsl(50, 70%, 55%)', time: 1800 }] },
  { date: '2025-01-25', totalTime: 21600, taskBreakdown: [{ taskId: '1', taskName: 'Work', color: 'hsl(145, 60%, 45%)', time: 7200 }, { taskId: '4', taskName: 'Reading', color: 'hsl(320, 50%, 55%)', time: 5400 }, { taskId: '2', taskName: 'Study', color: 'hsl(200, 60%, 50%)', time: 5400 }, { taskId: '5', taskName: 'Side Project', color: 'hsl(280, 50%, 55%)', time: 3600 }] },
  { date: '2025-01-26', totalTime: 32400, taskBreakdown: [{ taskId: '1', taskName: 'Work', color: 'hsl(145, 60%, 45%)', time: 18000 }, { taskId: '3', taskName: 'Exercise', color: 'hsl(50, 70%, 55%)', time: 5400 }, { taskId: '2', taskName: 'Study', color: 'hsl(200, 60%, 50%)', time: 5400 }, { taskId: '4', taskName: 'Reading', color: 'hsl(320, 50%, 55%)', time: 3600 }] },
  { date: '2025-01-27', totalTime: 27000, taskBreakdown: [{ taskId: '1', taskName: 'Work', color: 'hsl(145, 60%, 45%)', time: 12600 }, { taskId: '5', taskName: 'Side Project', color: 'hsl(280, 50%, 55%)', time: 7200 }, { taskId: '2', taskName: 'Study', color: 'hsl(200, 60%, 50%)', time: 3600 }, { taskId: '3', taskName: 'Exercise', color: 'hsl(50, 70%, 55%)', time: 3600 }] },
  { date: '2025-01-28', totalTime: 30600, taskBreakdown: [{ taskId: '1', taskName: 'Work', color: 'hsl(145, 60%, 45%)', time: 16200 }, { taskId: '2', taskName: 'Study', color: 'hsl(200, 60%, 50%)', time: 7200 }, { taskId: '4', taskName: 'Reading', color: 'hsl(320, 50%, 55%)', time: 3600 }, { taskId: '3', taskName: 'Exercise', color: 'hsl(50, 70%, 55%)', time: 3600 }] },
  { date: '2025-01-29', totalTime: 19800, taskBreakdown: [{ taskId: '1', taskName: 'Work', color: 'hsl(145, 60%, 45%)', time: 9000 }, { taskId: '5', taskName: 'Side Project', color: 'hsl(280, 50%, 55%)', time: 5400 }, { taskId: '2', taskName: 'Study', color: 'hsl(200, 60%, 50%)', time: 3600 }, { taskId: '3', taskName: 'Exercise', color: 'hsl(50, 70%, 55%)', time: 1800 }] },
]
