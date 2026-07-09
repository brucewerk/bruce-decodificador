import { motion } from "framer-motion";
import { useState } from "react";

type Props = {
  text: string;
};

export function TextStats({ text }: Props) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const chars = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const lines = text ? text.split("\n").length : 0;
  const spaces = text.split(" ").length - 1;

  const letters = text.replace(/[^a-zA-Z]/g, "").length;
  const numbers = text.replace(/[^0-9]/g, "").length;
  const specialChars = text.replace(/[a-zA-Z0-9\s]/g, "").length;
  const paragraphs = text ? text.split(/\n\s*\n/).length : 0;

  return (
    <motion.div
      className="textStats"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="statsRow">
        <span>📝 {chars} caracteres</span>
        <span>📄 {words} palavras</span>
        <span>📃 {lines} linhas</span>
        <span>␣ {spaces} espaços</span>
        <button
          className="statsToggle"
          onClick={() => setShowAdvanced(!showAdvanced)}
          title="Mostrar estatísticas avançadas"
        >
          {showAdvanced ? "▲" : "▼"}
        </button>
      </div>

      {showAdvanced && (
        <motion.div
          className="statsAdvanced"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <span>🔤 {letters} letras</span>
          <span>🔢 {numbers} números</span>
          <span>✨ {specialChars} especiais</span>
          <span>📑 {paragraphs} parágrafos</span>
        </motion.div>
      )}
    </motion.div>
  );
}
