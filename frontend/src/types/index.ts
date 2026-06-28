// src/types/index.ts
// All shared TypeScript interfaces live here.
// Import from this file everywhere — no scattered inline types.

export interface Item {
  id: number;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export type CreateItemPayload = Pick<Item, "name" | "description">;
