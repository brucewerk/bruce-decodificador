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
        border: "1px solid var(--border)",
        background: "var(--bg)",
        color: "#22c55e",
        fontFamily: "var(--font-mono)",
        outline: "none",
      }}
    />
  );
}

export default OutputArea;
