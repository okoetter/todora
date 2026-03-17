<script setup lang="ts">
import { computed } from "vue";

import type { AppSettings } from "../../types/settings";
import type { Task } from "../../types/task";

const props = defineProps<{
  task: Task;
  dueDateFormat: AppSettings["dueDateFormat"];
}>();

const formattedDueDate = computed(() => {
  if (!props.task.dueDate) {
    return null;
  }

  if (props.dueDateFormat === "iso") {
    return props.task.dueDate;
  }

  const date = new Date(`${props.task.dueDate}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return props.task.dueDate;
  }

  if (props.dueDateFormat === "long") {
    return new Intl.DateTimeFormat(undefined, {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date);
  }

  return new Intl.DateTimeFormat(undefined, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(date);
});
</script>

<template>
  <li class="task-list__item" :class="{ 'is-done': task.done }">
    <label class="task-row">
      <input class="task-row__checkbox" type="checkbox" :checked="task.done" disabled />

      <div class="task-row__content">
        <div class="task-row__topline">
          <span class="task-row__title">{{ task.title }}</span>
          <span v-if="formattedDueDate" class="task-row__due-date">{{ formattedDueDate }}</span>
        </div>

        <ul v-if="task.tags.length > 0" class="tag-list">
          <li v-for="tag in task.tags" :key="tag" class="tag-list__item">
            {{ tag }}
          </li>
        </ul>
      </div>
    </label>
  </li>
</template>

<style scoped>
.task-list__item {
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  background: #f9fafb;
}

.task-row {
  display: grid;
  grid-template-columns: 24px 1fr;
  gap: 16px;
  align-items: flex-start;
  padding: 18px 20px;
}

.task-row__checkbox {
  width: 20px;
  height: 20px;
  margin-top: 2px;
}

.task-row__content {
  min-width: 0;
}

.task-row__topline {
  display: flex;
  gap: 12px;
  align-items: baseline;
  justify-content: space-between;
}

.task-row__title {
  font-size: 17px;
  font-weight: 600;
}

.task-row__due-date {
  flex-shrink: 0;
  font-size: 13px;
  color: #6b7280;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
}

.tag-list__item {
  padding: 6px 10px;
  border-radius: 999px;
  background: #dbeafe;
  font-size: 12px;
  font-weight: 600;
  color: #1d4ed8;
}

.is-done {
  background: #f3f4f6;
}

.is-done .task-row__title {
  color: #9ca3af;
  text-decoration: line-through;
}

.is-done .task-row__due-date {
  color: #9ca3af;
}

@media (max-width: 640px) {
  .task-row__topline {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
