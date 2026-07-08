// Adicione ao array de dialetos
const dialects = [
  { id: "vog" as const, label: "🔐 VOG", desc: "Vogais expandida" },
  { id: "num" as const, label: "🔢 NUM", desc: "Alfabeto numérico" },
  { id: "base64" as const, label: "📦 Base64", desc: "Codificação Base64" },
  { id: "rot13" as const, label: "🔄 ROT13", desc: "Cifra de César 13" },
  { id: "morse" as const, label: "📡 Morse", desc: "Código Morse" },
];

// No JSX substitua a seção de dialetos por:
<div className={styles.dialects}>
  {dialects.map((d) => (
    <button
      key={d.id}
      className={`${styles.card} ${dialect === d.id ? styles.active : ""}`}
      onClick={() => setDialect(d.id)}
    >
      {d.label}
      <span>{d.desc}</span>
    </button>
  ))}
</div>;
