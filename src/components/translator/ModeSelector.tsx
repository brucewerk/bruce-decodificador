import styles from "./Translator.module.css";

type Props = {
  mode: "encode" | "decode";
  onChange(mode: "encode" | "decode"): void;
};

export default function ModeSelector({ mode, onChange }: Props) {
  return (
    <div className={styles.modeSwitch}>
      <button
        className={mode === "encode" ? styles.activeMode : ""}
        onClick={() => onChange("encode")}
      >
        🔐 Encode
      </button>

      <button
        className={mode === "decode" ? styles.activeMode : ""}
        onClick={() => onChange("decode")}
      >
        🔓 Decode
      </button>
    </div>
  );
}
