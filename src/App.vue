<script setup lang="ts">
import { computed } from 'vue'

import { createDemoTaskStore } from './data/task-store'
import TaskList from './components/task/TaskList.vue'
import TaskToolbar from './components/task/TaskToolbar.vue'

const taskStore = createDemoTaskStore()

const tasks = computed(() => [...taskStore.tasks].sort((left, right) => left.order - right.order))
const completedTaskCount = computed(() => tasks.value.filter((task) => task.done).length)
</script>

<template>
  <main class="app-shell">
    <section class="task-panel">
      <header class="task-panel__header">
        <p class="task-panel__eyebrow">Todora</p>
        <h1>Tasks</h1>
        <p class="task-panel__intro">First static task list view based on demo data.</p>
      </header>

      <TaskToolbar :task-count="tasks.length" :completed-task-count="completedTaskCount" />
      <TaskList :tasks="tasks" />
    </section>
  </main>
</template>

<style scoped>
:global(body) {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f3f4f6;
  color: #111827;
}

:global(*) {
  box-sizing: border-box;
}

.app-shell {
  min-height: 100vh;
  padding: 48px 20px;
}

.task-panel {
  max-width: 720px;
  margin: 0 auto;
  padding: 32px;
  border-radius: 20px;
  background: #ffffff;
  box-shadow: 0 18px 50px rgba(15, 23, 42, 0.08);
}

.task-panel__header {
  margin-bottom: 24px;
}

.task-panel__eyebrow {
  margin: 0 0 8px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #2563eb;
}

.task-panel__header h1 {
  margin: 0;
  font-size: 32px;
  line-height: 1.1;
}

.task-panel__intro {
  margin: 8px 0 0;
  color: #4b5563;
}
</style>
