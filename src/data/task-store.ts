import type { TaskStore } from '../types/task'

export function createInitialTaskStore(): TaskStore {
  return {
    version: 1,
    tasks: [],
    sync: {
      lastSyncedAt: null,
    },
  }
}

export function createDemoTaskStore(): TaskStore {
  return {
    version: 1,
    tasks: [
      {
        id: 'task-1',
        title: 'Buy milk',
        done: false,
        createdAt: '2026-03-15T08:00:00.000Z',
        updatedAt: '2026-03-15T08:00:00.000Z',
        dueDate: '2026-03-16',
        tags: ['shopping'],
        order: 0,
      },
      {
        id: 'task-2',
        title: 'Plan Vue project structure',
        done: true,
        createdAt: '2026-03-15T08:30:00.000Z',
        updatedAt: '2026-03-15T09:15:00.000Z',
        dueDate: null,
        tags: ['project', 'vue'],
        order: 1,
      },
      {
        id: 'task-3',
        title: 'Evaluate WebDAV sync',
        done: false,
        createdAt: '2026-03-15T09:45:00.000Z',
        updatedAt: '2026-03-15T09:45:00.000Z',
        dueDate: '2026-03-20',
        tags: ['sync'],
        order: 2,
      },
    ],
    sync: {
      lastSyncedAt: null,
    },
  }
}
