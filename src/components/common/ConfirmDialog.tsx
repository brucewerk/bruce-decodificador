import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import styles from "./ConfirmDialog.module.css";

type Props = {
  open: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "danger" | "warning" | "info";
  onConfirm(): void;
  onCancel(): void;
};

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  variant = "danger",
  onConfirm,
  onCancel,
}: Props) {
  if (!open) return null;

  const getVariantStyles = () => {
    switch (variant) {
      case "danger":
        return { confirm: styles.confirmDanger, icon: "🔴" };
      case "warning":
        return { confirm: styles.confirmWarning, icon: "⚠️" };
      case "info":
        return { confirm: styles.confirmInfo, icon: "ℹ️" };
      default:
        return { confirm: styles.confirmDanger, icon: "🔴" };
    }
  };

  const variantStyles = getVariantStyles();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className={styles.dialog}
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <div className={styles.iconWrapper}>
              <AlertTriangle size={28} />
            </div>
            <h3>{title}</h3>
            <p>{message}</p>
            <div className={styles.actions}>
              <button className={styles.cancel} onClick={onCancel}>
                {cancelText}
              </button>
              <button
                className={`${styles.confirm} ${variantStyles.confirm}`}
                onClick={onConfirm}
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
