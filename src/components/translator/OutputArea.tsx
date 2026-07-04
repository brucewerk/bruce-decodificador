interface Props {
  value: string;
}

function OutputArea({ value }: Props) {
  return (
    <textarea
      value={value}
      readOnly
      placeholder="Resultado..."
      style={{
        width: "100%",
        minHeight: "180px",
        resize: "none",
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid #1f2937",
        background: "#0b1220",
        color: "#22c55e",
        fontFamily: "JetBrains Mono, monospace",
        outline: "none",
      }}
    />
  );
}

export default OutputArea;
