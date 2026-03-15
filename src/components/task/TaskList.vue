<script setup lang="ts">
import type { Task } from '../../types/task'
import TaskListItem from './TaskListItem.vue'

defineProps<{
  tasks: Task[]
}>()
</script>

<template>
  <ul class="task-list">
    <TaskListItem v-for="task in tasks" :key="task.id" :task="task" />
  </ul>
</template>

<style scoped>
.task-list {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>
