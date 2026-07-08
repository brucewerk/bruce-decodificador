import { motion } from "framer-motion";
import styles from "./Translator.module.css";

type Props = {
  text: string;
};

export function TextStats({ text }: Props) {
  const chars = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const lines = text ? text.split("\n").length : 0;
  const spaces = text.split(" ").length - 1;

  return (
    <motion.div
      className={styles.textStats}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <span>📝 {chars} caracteres</span>
      <span>📄 {words} palavras</span>
      <span>📃 {lines} linhas</span>
      <span>␣ {spaces} espaços</span>
    </motion.div>
  );
}
