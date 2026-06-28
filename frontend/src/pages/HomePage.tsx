import { Link } from "react-router-dom";
import styles from "./HomePage.module.css";

function HomePage() {
  return (
    <div className={styles.hero}>
      <h1 className={styles.title}>Welcome to MyApp 🚀</h1>
      <p className={styles.subtitle}>
        React · Vite · TypeScript · Django REST Framework · PostgreSQL · Docker
      </p>
      <Link to="/items" className={styles.cta}>
        Browse Items →
      </Link>
    </div>
  );
}

export default HomePage;
