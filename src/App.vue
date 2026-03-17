<script setup lang="ts">
import { computed, ref, watch } from "vue";

import SettingsView from "./components/SettingsView.vue";
import { createDemoTaskStore } from "./data/task-store";
import { loadAppSettings, saveAppSettings } from "./data/settings";
import TaskList from "./components/task/TaskList.vue";
import TaskToolbar from "./components/task/TaskToolbar.vue";

const taskStore = createDemoTaskStore();
const currentView = ref<"tasks" | "settings">("tasks");
const settings = ref(loadAppSettings());

const tasks = computed(() => [...taskStore.tasks].sort((left, right) => left.order - right.order));
const completedTaskCount = computed(() => tasks.value.filter((task) => task.done).length);

watch(
  settings,
  (nextSettings) => {
    saveAppSettings(nextSettings);
  },
  { deep: true }
);
</script>

<template>
  <main class="app-shell">
    <section class="task-panel">
      <header class="task-panel__header">
        <p class="task-panel__eyebrow">Todora</p>
        <h1>Tasks</h1>
        <p class="task-panel__intro">First static task list view based on demo data.</p>
      </header>

      <nav class="view-switcher" aria-label="Primary views">
        <button
          class="view-switcher__button"
          :class="{ 'is-active': currentView === 'tasks' }"
          type="button"
          @click="currentView = 'tasks'"
        >
          Tasks
        </button>
        <button
          class="view-switcher__button"
          :class="{ 'is-active': currentView === 'settings' }"
          type="button"
          @click="currentView = 'settings'"
        >
          Settings
        </button>
      </nav>

      <template v-if="currentView === 'tasks'">
        <TaskToolbar :task-count="tasks.length" :completed-task-count="completedTaskCount" />
        <TaskList :tasks="tasks" :due-date-format="settings.dueDateFormat" />
      </template>

      <SettingsView v-else :settings="settings" @update:settings="settings = $event" />
    </section>
  </main>
</template>

<style scoped>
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

.view-switcher {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.view-switcher__button {
  padding: 10px 14px;
  border: 1px solid #d1d5db;
  border-radius: 999px;
  background: #ffffff;
  color: #374151;
  font: inherit;
}

.view-switcher__button.is-active {
  border-color: #2563eb;
  background: #dbeafe;
  color: #1d4ed8;
}

@media (max-width: 640px) {
  .app-shell {
    padding: 24px 14px;
  }

  .task-panel {
    padding: 24px 18px;
  }

  .view-switcher {
    flex-wrap: wrap;
  }
}
</style>
