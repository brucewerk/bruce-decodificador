interface Props {
  value: string;
  onChange: (value: string) => void;
}

function InputArea({ value, onChange }: Props) {
  return (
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
        border: "1px solid #1f2937",
        background: "#0b1220",
        color: "#f3f4f6",
        fontFamily: "JetBrains Mono, monospace",
        outline: "none",
      }}
    />
  );
}

export default InputArea;
