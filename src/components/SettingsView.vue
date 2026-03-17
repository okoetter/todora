<script setup lang="ts">
import type { AppSettings, DueDateFormat } from "../types/settings";

const props = defineProps<{
  settings: AppSettings;
}>();

const emit = defineEmits<{
  "update:settings": [settings: AppSettings];
}>();

function updateDueDateFormat(event: Event): void {
  const nextDueDateFormat = (event.target as HTMLSelectElement).value as DueDateFormat;

  emit("update:settings", {
    ...props.settings,
    dueDateFormat: nextDueDateFormat
  });
}
</script>

<template>
  <section class="settings-view" aria-labelledby="settings-heading">
    <header class="settings-view__header">
      <h2 id="settings-heading">Settings</h2>
      <p class="settings-view__intro">Manage preferences</p>
    </header>

    <div class="settings-group">
      <label class="settings-field" for="due-date-format">
        <span class="settings-field__label">Due date format</span>
        <span class="settings-field__help">Controls how due dates are shown in the task list.</span>
      </label>

      <select
        id="due-date-format"
        class="settings-select"
        :value="settings.dueDateFormat"
        @change="updateDueDateFormat"
      >
        <option value="locale">Local numeric date</option>
        <option value="long">Long date</option>
        <option value="iso">ISO date</option>
      </select>
    </div>
  </section>
</template>

<style scoped>
.settings-view {
  display: grid;
  gap: 24px;
}

.settings-view__header h2 {
  margin: 0;
  font-size: 24px;
}

.settings-view__intro {
  margin: 8px 0 0;
  color: #4b5563;
}

.settings-group {
  display: grid;
  gap: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  background: #f9fafb;
}

.settings-field {
  display: grid;
  gap: 4px;
}

.settings-field__label {
  font-size: 15px;
  font-weight: 600;
}

.settings-field__help {
  color: #6b7280;
}

.settings-select {
  width: min(280px, 100%);
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  background: #ffffff;
  font: inherit;
  color: #111827;
}
</style>
