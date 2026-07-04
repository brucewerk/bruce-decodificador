function Footer() {
  return (
    <footer
      style={{
        marginTop: "3rem",
        borderTop: "1px solid #374151",
      }}
    >
      <div
        style={{
          width: "min(1100px, calc(100% - 2rem))",
          margin: "0 auto",
          padding: "1.5rem 0",
          textAlign: "center",
        }}
      >
        Desenvolvido por{" "}
        <a
          href="https://klingklang.free.nf"
          target="_blank"
          rel="noopener noreferrer"
        >
          BruCe
        </a>{" "}
        - 2026
      </div>
    </footer>
  );
}

export default Footer;
