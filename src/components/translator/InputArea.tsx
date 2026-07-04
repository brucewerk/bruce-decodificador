interface Props {
  value: string;
  onChange: (value: string) => void;
}

function InputArea({ value, onChange }: Props) {
  return (
    <>
      <h3>Texto Original</h3>

      <textarea
        rows={8}
        style={{ width: "100%", marginTop: 10 }}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </>
  );
}

export default InputArea;
