<script setup lang="ts">
import { ref } from 'vue'
import type { GoalInterface } from '@/interfaces/GoalInterface'
import { useGoalStore } from '@/stores/goalStore'
import { mockTasks } from '@/utils/mockData'

const goalStore = useGoalStore()

const dialogOpen = ref(false)
const editingGoal = ref<GoalInterface | null>(null)
const selectedTaskId = ref('')
const targetHours = ref('')
const period = ref<'weekly' | 'monthly'>('weekly')

function getTaskById(taskId: string) {
  return mockTasks.find((t) => t.id === taskId)
}

function openAddDialog(): void {
  editingGoal.value = null
  selectedTaskId.value = ''
  targetHours.value = ''
  period.value = 'weekly'
  dialogOpen.value = true
}

function openEditDialog(goal: GoalInterface): void {
  editingGoal.value = goal
  selectedTaskId.value = goal.taskId
  targetHours.value = goal.targetHours.toString()
  period.value = goal.period
  dialogOpen.value = true
}

function handleSave(): void {
  if (!selectedTaskId.value || !targetHours.value) return
  if (editingGoal.value) {
    goalStore.updateGoal(editingGoal.value.id, {
      taskId: selectedTaskId.value,
      targetHours: Number(targetHours.value),
      period: period.value,
    })
  } else {
    goalStore.addGoal(selectedTaskId.value, Number(targetHours.value), period.value)
  }
  dialogOpen.value = false
}

function handleDelete(goalId: string): void {
  goalStore.deleteGoal(goalId)
}
</script>

<template>
  <div class="goals">
    <div class="page-header">
      <div>
        <h1>Goals</h1>
        <p>Set and track your time goals</p>
      </div>
      <button class="btn-primary" @click="openAddDialog">+ Add Goal</button>
    </div>

    <!-- Summary -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-header"><span class="stat-label">Active Goals</span><span>🎯</span></div>
        <div class="stat-value">{{ goalStore.goals.length }}</div>
        <div class="stat-sub">{{ goalStore.goals.length - goalStore.completedGoals.length }} in progress</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><span class="stat-label">Completed</span><span>🏆</span></div>
        <div class="stat-value">{{ goalStore.completedGoals.length }}</div>
        <div class="stat-sub">Goals achieved</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><span class="stat-label">Overall Progress</span><span>📈</span></div>
        <div class="stat-value">{{ Math.round(goalStore.overallProgress * 100) }}%</div>
        <div class="progress-bar-track">
          <div class="progress-bar-fill" :style="{ width: (goalStore.overallProgress * 100) + '%' }" />
        </div>
      </div>
    </div>

    <!-- Goals List -->
    <div class="goals-section">
      <h2>Your Goals</h2>
      <div v-if="goalStore.goals.length === 0" class="empty-state">
        <span class="empty-icon">🎯</span>
        <p>No goals set yet. Add a goal to start tracking your progress.</p>
        <button class="btn-outline" @click="openAddDialog">+ Add Goal</button>
      </div>
      <div v-else class="goals-grid">
        <div v-for="goal in goalStore.goals" :key="goal.id" class="goal-card">
          <div v-if="getTaskById(goal.taskId)" :style="{ backgroundColor: getTaskById(goal.taskId)!.color }" class="goal-color-bar" />
          <div class="goal-body">
            <div class="goal-header">
              <div>
                <p class="goal-task-name">{{ getTaskById(goal.taskId)?.name }}</p>
                <p class="goal-period">{{ goal.period }} goal</p>
              </div>
              <div class="goal-actions">
                <button class="btn-icon" @click="openEditDialog(goal)">✏️</button>
                <button class="btn-icon danger" @click="handleDelete(goal.id)">🗑️</button>
              </div>
            </div>
            <div class="goal-progress">
              <div class="goal-numbers">
                <span class="goal-current" :style="{ color: getTaskById(goal.taskId)?.color }">{{ goal.currentHours }}</span>
                <span class="goal-target"> / {{ goal.targetHours }}h</span>
              </div>
              <span v-if="goalStore.isCompleted(goal)" class="completed-badge">✓ Completed</span>
            </div>
            <div class="bar-track">
              <div
                class="bar-fill"
                :style="{ width: goalStore.getProgress(goal) + '%', backgroundColor: getTaskById(goal.taskId)?.color }"
              />
            </div>
            <p class="pct-text">{{ goalStore.getProgress(goal).toFixed(0) }}% complete</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Dialog -->
    <Teleport to="body">
      <div v-if="dialogOpen" class="dialog-overlay" @click.self="dialogOpen = false">
        <div class="dialog">
          <h2>{{ editingGoal ? 'Edit Goal' : 'Add New Goal' }}</h2>
          <div class="form-group">
            <label>Task</label>
            <select v-model="selectedTaskId" class="form-input">
              <option value="" disabled>Select a task</option>
              <option v-for="task in mockTasks" :key="task.id" :value="task.id">{{ task.name }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Target Hours</label>
            <input v-model="targetHours" type="number" min="1" placeholder="Enter target hours" class="form-input" />
          </div>
          <div class="form-group">
            <label>Period</label>
            <select v-model="period" class="form-input">
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
          <div class="dialog-footer">
            <button class="btn-secondary" @click="dialogOpen = false">Cancel</button>
            <button class="btn-primary" :disabled="!selectedTaskId || !targetHours" @click="handleSave">
              {{ editingGoal ? 'Save Changes' : 'Add Goal' }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.goals { display: flex; flex-direction: column; gap: 1.5rem; }
.page-header { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem; }
.page-header h1 { font-size: 1.5rem; font-weight: 700; color: var(--color-foreground); margin: 0; }
.page-header p { color: var(--color-muted-foreground); margin: 0; font-size: 0.875rem; }
.btn-primary { padding: 0.5rem 1.25rem; background: var(--color-primary); color: var(--color-primary-foreground); border: none; border-radius: 0.5rem; font-size: 0.875rem; font-weight: 500; cursor: pointer; }
.btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-secondary { padding: 0.5rem 1.25rem; background: var(--color-secondary); color: var(--color-secondary-foreground); border: 1px solid var(--color-border); border-radius: 0.5rem; font-size: 0.875rem; font-weight: 500; cursor: pointer; }
.btn-outline { padding: 0.5rem 1.25rem; background: none; border: 1px solid var(--color-border); color: var(--color-foreground); border-radius: 0.5rem; font-size: 0.875rem; cursor: pointer; margin-top: 0.75rem; }
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; }
.stat-card { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; padding: 1.25rem; }
.stat-header { display: flex; justify-content: space-between; margin-bottom: 0.5rem; }
.stat-label { font-size: 0.8rem; color: var(--color-muted-foreground); font-weight: 500; }
.stat-value { font-size: 1.5rem; font-weight: 700; color: var(--color-card-foreground); }
.stat-sub { font-size: 0.75rem; color: var(--color-muted-foreground); margin-top: 0.25rem; }
.progress-bar-track { height: 0.4rem; background: var(--color-secondary); border-radius: 9999px; overflow: hidden; margin-top: 0.5rem; }
.progress-bar-fill { height: 100%; background: var(--color-primary); border-radius: 9999px; transition: width 0.3s; }
.goals-section { display: flex; flex-direction: column; gap: 1rem; }
.goals-section h2 { font-size: 1.1rem; font-weight: 600; color: var(--color-foreground); margin: 0; }
.empty-state { background: var(--color-card); border: 1px dashed var(--color-border); border-radius: 0.75rem; padding: 3rem; text-align: center; }
.empty-icon { font-size: 3rem; display: block; opacity: 0.3; margin-bottom: 1rem; }
.empty-state p { color: var(--color-muted-foreground); margin: 0; }
.goals-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1rem; }
.goal-card { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; display: flex; overflow: hidden; }
.goal-color-bar { width: 4px; flex-shrink: 0; }
.goal-body { flex: 1; padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem; }
.goal-header { display: flex; justify-content: space-between; align-items: flex-start; }
.goal-task-name { font-weight: 600; color: var(--color-card-foreground); margin: 0; }
.goal-period { font-size: 0.8rem; color: var(--color-muted-foreground); margin: 0; text-transform: capitalize; }
.goal-actions { display: flex; gap: 0.25rem; }
.btn-icon { background: none; border: none; cursor: pointer; padding: 0.25rem; border-radius: 0.25rem; font-size: 0.875rem; opacity: 0.6; transition: opacity 0.2s; }
.btn-icon:hover { opacity: 1; }
.btn-icon.danger:hover { color: var(--color-destructive); }
.goal-progress { display: flex; justify-content: space-between; align-items: flex-end; }
.goal-current { font-size: 2rem; font-weight: 700; line-height: 1; }
.goal-target { color: var(--color-muted-foreground); font-size: 0.9rem; }
.completed-badge { font-size: 0.75rem; font-weight: 500; color: var(--color-primary); background: rgba(101,196,130,0.15); padding: 0.2rem 0.5rem; border-radius: 0.25rem; }
.bar-track { height: 0.6rem; background: var(--color-secondary); border-radius: 9999px; overflow: hidden; }
.bar-fill { height: 100%; border-radius: 9999px; transition: width 0.3s; }
.pct-text { font-size: 0.75rem; color: var(--color-muted-foreground); text-align: right; margin: 0; }

/* Dialog */
.dialog-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center; z-index: 100; }
.dialog { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; padding: 1.5rem; width: 100%; max-width: 28rem; display: flex; flex-direction: column; gap: 1rem; }
.dialog h2 { font-size: 1.25rem; font-weight: 600; color: var(--color-card-foreground); margin: 0; }
.form-group { display: flex; flex-direction: column; gap: 0.375rem; }
.form-group label { font-size: 0.875rem; font-weight: 500; color: var(--color-card-foreground); }
.form-input { padding: 0.5rem 0.75rem; background: var(--color-input); border: 1px solid var(--color-border); border-radius: 0.5rem; color: var(--color-foreground); font-size: 0.875rem; width: 100%; box-sizing: border-box; }
.dialog-footer { display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 0.5rem; }
</style>
