import { CheckCircle, AlertCircle, Info } from "lucide-react";

import styles from "./Toast.module.css";

export type ToastType = "success" | "error" | "info";

type Props = {
  open: boolean;
  message: string;
  type?: ToastType;
};

export default function Toast({ open, message, type = "success" }: Props) {
  if (!open) {
    return null;
  }

  const Icon =
    type === "success" ? CheckCircle : type === "error" ? AlertCircle : Info;

  return (
    <div className={`${styles.toast} ${styles[type]}`}>
      <Icon size={18} />

      <span>{message}</span>
    </div>
  );
}
