// src/hooks/useItems.ts
import { useState, useEffect, useCallback } from "react";
import itemsService from "../api/itemsService";
import type { Item, CreateItemPayload } from "../types";

interface UseItemsReturn {
  items: Item[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  createItem: (payload: CreateItemPayload) => Promise<Item>;
  deleteItem: (id: number) => Promise<void>;
}

export function useItems(): UseItemsReturn {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await itemsService.getAll();
      // DRF paginates — results live in data.results
      setItems(data.results ?? (data as unknown as Item[]));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to fetch items.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createItem = async (payload: CreateItemPayload): Promise<Item> => {
    const { data } = await itemsService.create(payload);
    setItems((prev) => [data, ...prev]);
    return data;
  };

  const deleteItem = async (id: number): Promise<void> => {
    await itemsService.delete(id);
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return { items, loading, error, refetch: fetchItems, createItem, deleteItem };
}
