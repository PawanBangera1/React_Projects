import {zustand} from 'zustand';
import {persist} from 'zustand/middleware';

const useTaskStore = zustand(
  persist(
    (set) => ({
        tasks: [],
        setTasks: (tasksOrUpdater) =>
        set((state) => ({
          tasks:    
            typeof tasksOrUpdater === "function"
              ? tasksOrUpdater(state.tasks)
              : tasksOrUpdater,
        })),
        clearTasks: () => set({ tasks: [] }),
    }),
    {
      name: 'task-storage',
    }
  )
);