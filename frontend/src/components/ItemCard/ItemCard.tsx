import type { Item } from "../../types";
import Button from "../Button/Button";
import styles from "./ItemCard.module.css";

interface ItemCardProps {
  item: Item;
  onDelete: (id: number) => void;
}

function ItemCard({ item, onDelete }: ItemCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.body}>
        <h3 className={styles.title}>{item.name}</h3>
        {item.description && (
          <p className={styles.description}>{item.description}</p>
        )}
        <span className={styles.date}>
          {new Date(item.created_at).toLocaleDateString()}
        </span>
      </div>
      <div className={styles.actions}>
        <Button variant="danger" size="sm" onClick={() => onDelete(item.id)}>
          Delete
        </Button>
      </div>
    </div>
  );
}

export default ItemCard;
