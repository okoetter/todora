export type Task = {
  id: string;
  title: string;
  done: boolean;
  createdAt: string;
  updatedAt: string;
  dueDate?: string | null;
  tags: string[];
  order: number;
};

export type TaskStore = {
  version: 1;
  tasks: Task[];
  sync: {
    lastSyncedAt: string | null;
  };
};
