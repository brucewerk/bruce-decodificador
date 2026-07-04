interface Props {
  value: string;
}

function OutputArea({ value }: Props) {
  return (
    <>
      <h3>Texto Codificado</h3>

      <textarea
        rows={8}
        style={{ width: "100%", marginTop: 10 }}
        value={value}
        readOnly
      />
    </>
  );
}

export default OutputArea;
