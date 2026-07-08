import { TextStats } from "./TextStats";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

function InputArea({ value, onChange }: Props) {
  return (
    <>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Digite seu texto aqui..."
        style={{
          width: "100%",
          minHeight: "180px",
          resize: "none",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid var(--border)",
          background: "var(--bg)",
          color: "var(--text)",
          fontFamily: "JetBrains Mono, monospace",
          outline: "none",
          transition: "border-color 0.2s",
        }}
        onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
        onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
      />
      <TextStats text={value} />
    </>
  );
}

export default InputArea;
