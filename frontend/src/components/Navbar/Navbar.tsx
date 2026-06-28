import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  return (
    <header className={styles.header}>
      <div className={styles.brand}>MyApp</div>
      <nav className={styles.nav}>
        <NavLink to="/" className={linkClass}>Home</NavLink>
        <NavLink to="/items" className={linkClass}>Items</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
