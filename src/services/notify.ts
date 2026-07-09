import toast from "react-hot-toast";

export const notify = {
  success(message: string, duration?: number) {
    return toast.success(message, {
      duration: duration || 3000,
      icon: "✅",
      style: {
        background: "var(--panel)",
        color: "var(--text)",
        border: "1px solid var(--accent)",
      },
    });
  },

  error(message: string, duration?: number) {
    return toast.error(message, {
      duration: duration || 4000,
      icon: "❌",
      style: {
        background: "var(--panel)",
        color: "var(--text)",
        border: "1px solid #ef4444",
      },
    });
  },

  info(message: string, duration?: number) {
    return toast(message, {
      duration: duration || 3000,
      icon: "ℹ️",
      style: {
        background: "var(--panel)",
        color: "var(--text)",
        border: "1px solid #3b82f6",
      },
    });
  },

  loading(message: string) {
    return toast.loading(message, {
      style: {
        background: "var(--panel)",
        color: "var(--text)",
      },
    });
  },

  dismiss(id?: string) {
    toast.dismiss(id);
  },

  promise<T>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string;
      error: string;
    },
  ) {
    return toast.promise(promise, messages, {
      style: {
        background: "var(--panel)",
        color: "var(--text)",
        border: "1px solid var(--border)",
      },
    });
  },
};
