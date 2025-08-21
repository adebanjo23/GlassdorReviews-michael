import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface UIState {
  // Theme
  theme: "light" | "dark";

  // Layout
  sidebarCollapsed: boolean;

  // Global loading states
  globalLoading: boolean;

  // Modals and overlays
  activeModal: string | null;

  // Notifications
  notifications: Notification[];

  // Actions
  setTheme: (theme: "light" | "dark") => void;
  toggleTheme: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleSidebar: () => void;
  setGlobalLoading: (loading: boolean) => void;
  setActiveModal: (modal: string | null) => void;
  addNotification: (notification: Omit<Notification, "id">) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
}

interface Notification {
  id: string;
  type: "success" | "error" | "warning" | "info";
  title: string;
  message?: string;
  duration?: number;
}

export const useUIStore = create<UIState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        theme: "light",
        sidebarCollapsed: false,
        globalLoading: false,
        activeModal: null,
        notifications: [],

        // Actions
        setTheme: (theme) => set({ theme }),

        toggleTheme: () =>
          set((state) => ({
            theme: state.theme === "light" ? "dark" : "light",
          })),

        setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),

        toggleSidebar: () =>
          set((state) => ({
            sidebarCollapsed: !state.sidebarCollapsed,
          })),

        setGlobalLoading: (globalLoading) => set({ globalLoading }),

        setActiveModal: (activeModal) => set({ activeModal }),

        addNotification: (notificationData) => {
          const notification: Notification = {
            ...notificationData,
            id: Date.now().toString(),
          };

          set((state) => ({
            notifications: [...state.notifications, notification],
          }));

          // Auto-remove notification after duration
          if (notification.duration !== 0) {
            setTimeout(() => {
              get().removeNotification(notification.id);
            }, notification.duration || 5000);
          }
        },

        removeNotification: (id) =>
          set((state) => ({
            notifications: state.notifications.filter((n) => n.id !== id),
          })),

        clearNotifications: () => set({ notifications: [] }),
      }),
      {
        name: "ui-store",
        partialize: (state) => ({
          theme: state.theme,
          sidebarCollapsed: state.sidebarCollapsed,
        }),
      }
    ),
    {
      name: "ui-store",
    }
  )
);

export type { Notification };
