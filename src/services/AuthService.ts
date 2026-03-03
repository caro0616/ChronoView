import type { UserInterface } from '@/interfaces/UserInterface'

export class AuthService {
  login(email: string, _password: string): Promise<UserInterface> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: '1',
          name: 'John Doe',
          email,
          role: 'admin',
          createdAt: '2024-01-15',
          totalTrackedTime: 432000,
          tasksCount: 5,
        })
      }, 1000)
    })
  }

  register(name: string, email: string, _password: string): Promise<UserInterface> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: Date.now().toString(),
          name,
          email,
          role: 'user',
          createdAt: new Date().toISOString().split('T')[0],
          totalTrackedTime: 0,
          tasksCount: 0,
        })
      }, 1000)
    })
  }

  logout(): void {
    // In production: clear session/token
  }
}
