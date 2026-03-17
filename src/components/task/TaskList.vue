<script setup lang="ts">
import type { AppSettings } from "../../types/settings";
import type { Task } from "../../types/task";
import TaskItem from "./TaskItem.vue";

defineProps<{
  tasks: Task[];
  dueDateFormat: AppSettings["dueDateFormat"];
}>();
</script>

<template>
  <ul class="task-list">
    <TaskItem v-for="task in tasks" :key="task.id" :task="task" :due-date-format="dueDateFormat" />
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
