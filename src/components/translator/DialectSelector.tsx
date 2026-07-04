interface Props {
  value: string;
  onChange: (dialect: string) => void;
}

function DialectSelector({ value, onChange }: Props) {
  return (
    <div>
      <h3>Código</h3>

      <label style={{ marginRight: 20 }}>
        <input
          type="radio"
          value="vog"
          checked={value === "vog"}
          onChange={(e) => onChange(e.target.value)}
        />{" "}
        VOG
      </label>

      <label>
        <input
          type="radio"
          value="num"
          checked={value === "num"}
          onChange={(e) => onChange(e.target.value)}
        />{" "}
        NUM (Em breve)
      </label>
    </div>
  );
}

export default DialectSelector;
