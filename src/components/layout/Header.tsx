import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <h1>BruCe</h1>
        <span>DECODIFICADOR</span>
      </div>

      <p className={styles.subtitle}>Tradução • Criptografia • Aprendizado</p>
    </header>
  );
}

export default Header;
