<script setup lang="ts">
import { ref, watch } from 'vue'
import type { TaskInterface } from '@/interfaces/TaskInterface'

const props = defineProps<{
  open: boolean
  editTask?: TaskInterface | null
}>()

const emit = defineEmits<{
  'update:open': [value: boolean]
  save: [data: Omit<TaskInterface, 'id' | 'totalTime' | 'isRunning' | 'lastStarted'>]
}>()

const COLORS = [
  'hsl(145, 60%, 45%)',
  'hsl(200, 60%, 50%)',
  'hsl(50, 70%, 55%)',
  'hsl(320, 50%, 55%)',
  'hsl(280, 50%, 55%)',
  'hsl(0, 70%, 55%)',
  'hsl(30, 80%, 55%)',
]

const CATEGORIES = ['Productivity', 'Learning', 'Health', 'Entertainment', 'Other']

const name = ref('')
const color = ref(COLORS[0])
const category = ref(CATEGORIES[0])

watch(() => props.editTask, (task) => {
  if (task) {
    name.value = task.name
    color.value = task.color
    category.value = task.category
  } else {
    name.value = ''
    color.value = COLORS[0]
    category.value = CATEGORIES[0]
  }
}, { immediate: true })

function handleSave(): void {
  if (!name.value.trim()) return
  emit('save', { name: name.value.trim(), color: color.value, category: category.value })
  emit('update:open', false)
}

function handleClose(): void {
  emit('update:open', false)
}
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="dialog-overlay" @click.self="handleClose">
      <div class="dialog">
        <h2 class="dialog-title">{{ editTask ? 'Edit Task' : 'Add New Task' }}</h2>

        <div class="form-group">
          <label class="form-label">Task Name</label>
          <input v-model="name" class="form-input" placeholder="Enter task name" />
        </div>

        <div class="form-group">
          <label class="form-label">Category</label>
          <select v-model="category" class="form-input">
            <option v-for="cat in CATEGORIES" :key="cat" :value="cat">{{ cat }}</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Color</label>
          <div class="color-grid">
            <button
              v-for="c in COLORS"
              :key="c"
              class="color-btn"
              :class="{ selected: color === c }"
              :style="{ backgroundColor: c }"
              @click="color = c"
            />
          </div>
        </div>

        <div class="dialog-footer">
          <button class="btn btn-secondary" @click="handleClose">Cancel</button>
          <button class="btn btn-primary" :disabled="!name.trim()" @click="handleSave">
            {{ editTask ? 'Save Changes' : 'Add Task' }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.dialog-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}
.dialog {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1.5rem;
  width: 100%;
  max-width: 28rem;
}
.dialog-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-card-foreground);
  margin: 0 0 1.25rem;
}
.form-group { margin-bottom: 1rem; }
.form-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-card-foreground);
  margin-bottom: 0.375rem;
}
.form-input {
  width: 100%;
  padding: 0.5rem 0.75rem;
  background: var(--color-input);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  color: var(--color-foreground);
  font-size: 0.875rem;
  box-sizing: border-box;
}
.color-grid {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.color-btn {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
  transition: transform 0.1s;
}
.color-btn.selected {
  border-color: var(--color-foreground);
  transform: scale(1.2);
}
.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 1.5rem;
}
.btn {
  padding: 0.5rem 1.25rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  border: 1px solid var(--color-border);
  transition: opacity 0.2s;
}
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-secondary { background: var(--color-secondary); color: var(--color-secondary-foreground); }
.btn-primary { background: var(--color-primary); color: var(--color-primary-foreground); border-color: transparent; }
</style>
