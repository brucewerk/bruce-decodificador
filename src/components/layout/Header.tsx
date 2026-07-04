function Header() {
  return (
    <header className="header">
      <div
        style={{
          width: "min(1100px, calc(100% - 2rem))",
          margin: "0 auto",
          padding: "2rem 0",
        }}
      >
        <h1>🔐 BruCe - Decodificador</h1>

        <p>
          Plataforma modular de codificação, decodificação e estudo de dialetos
          criptográficos.
        </p>
      </div>
    </header>
  );
}

export default Header;
