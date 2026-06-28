import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

function NotFoundPage() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.code}>404</h1>
      <p className={styles.msg}>Page not found.</p>
      <Link to="/" className={styles.back}>← Back to Home</Link>
    </div>
  );
}

export default NotFoundPage;
