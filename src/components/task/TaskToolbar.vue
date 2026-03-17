<script setup lang="ts">
defineProps<{
  taskCount: number;
  completedTaskCount: number;
}>();
</script>

<template>
  <div class="task-toolbar">
    <p class="task-toolbar__summary">{{ taskCount }} tasks, {{ completedTaskCount }} completed</p>
    <button class="task-toolbar__button" type="button" disabled>Clear completed</button>
  </div>
</template>

<style scoped>
.task-toolbar {
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.task-toolbar__summary {
  margin: 0;
  color: #4b5563;
}

.task-toolbar__button {
  padding: 10px 14px;
  border: 0;
  border-radius: 999px;
  background: #d1d5db;
  color: #6b7280;
  font: inherit;
}

@media (max-width: 640px) {
  .task-toolbar {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
