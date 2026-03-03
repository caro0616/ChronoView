import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: '/login',
    component: () => import('@/views/LoginView.vue'),
  },
  {
    path: '/register',
    component: () => import('@/views/RegisterView.vue'),
  },
  {
    path: '/dashboard',
    component: () => import('@/views/AppLayoutView.vue'),
    children: [
      {
        path: '',
        component: () => import('@/views/DashboardView.vue'),
      },
      {
        path: '/statistics',
        component: () => import('@/views/StatisticsView.vue'),
      },
      {
        path: '/goals',
        component: () => import('@/views/GoalsView.vue'),
      },
      {
        path: '/settings',
        component: () => import('@/views/SettingsView.vue'),
      },
    ],
  },
  {
    path: '/admin',
    component: () => import('@/views/AdminLayoutView.vue'),
    children: [
      {
        path: '',
        component: () => import('@/views/AdminOverviewView.vue'),
      },
      {
        path: 'users',
        component: () => import('@/views/AdminUsersView.vue'),
      },
    ],
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
