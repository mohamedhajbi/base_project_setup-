import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} MyApp — React + Vite + TypeScript · Django REST · PostgreSQL · Docker</p>
    </footer>
  );
}

export default Footer;
