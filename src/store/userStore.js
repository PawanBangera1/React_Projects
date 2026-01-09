import { create } from "zustand";
import { persist } from "zustand/middleware";

const useUserStore = create(
  persist(
    (set) => ({
      user: null,
      tasks: [],
      setUser: (userData) => set({ user: userData }),
      setTasks: (tasksOrUpdater) =>
        set((state) => ({
          tasks:
            typeof tasksOrUpdater === "function"
              ? tasksOrUpdater(state.tasks)
              : tasksOrUpdater,
        })),

      clearUser: () => set({ user: null }),
      clearTasks: () => set({ tasks: [] }),
    }),
    {
      name: "user-storage",
    }
  )
);

export default useUserStore;
