import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        Desenvolvido por{" "}
        <a
          href="https://klingklang.free.nf"
          target="_blank"
          rel="noopener noreferrer"
        >
          BruCe
        </a>{" "}
        - 2026
      </p>
    </footer>
  );
}

export default Footer;
