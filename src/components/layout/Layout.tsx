import Header from "./Header";
import Footer from "./Footer";
import styles from "./Layout.module.css";

interface Props {
  children: React.ReactNode;
}

function Layout({ children }: Props) {
  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>{children}</main>

      <Footer />
    </div>
  );
}

export default Layout;
