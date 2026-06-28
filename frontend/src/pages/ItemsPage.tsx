import { useState, type FormEvent, type ChangeEvent } from "react";
import { useItems } from "../hooks/useItems";
import type { CreateItemPayload } from "../types";
import ItemCard from "../components/ItemCard/ItemCard";
import Button from "../components/Button/Button";
import styles from "./ItemsPage.module.css";

function ItemsPage() {
  const { items, loading, error, createItem, deleteItem } = useItems();
  const [form, setForm] = useState<CreateItemPayload>({ name: "", description: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setSubmitting(true);
    try {
      await createItem(form);
      setForm({ name: "", description: "" });
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2 className={styles.heading}>Items</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          type="text"
          name="name"
          placeholder="Item name *"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          type="text"
          name="description"
          placeholder="Description (optional)"
          value={form.description}
          onChange={handleChange}
        />
        <Button type="submit" disabled={submitting}>
          {submitting ? "Adding…" : "Add Item"}
        </Button>
      </form>

      {loading && <p className={styles.info}>Loading…</p>}
      {error && <p className={styles.error}>{error}</p>}
      {!loading && items.length === 0 && (
        <p className={styles.info}>No items yet. Add one above!</p>
      )}

      <div className={styles.list}>
        {items.map((item) => (
          <ItemCard key={item.id} item={item} onDelete={deleteItem} />
        ))}
      </div>
    </div>
  );
}

export default ItemsPage;
