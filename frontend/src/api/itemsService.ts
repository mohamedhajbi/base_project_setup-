// src/api/itemsService.ts
import client from "./client";
import type { Item, CreateItemPayload, PaginatedResponse } from "../types";

const ENDPOINT = "/items/";

const itemsService = {
  getAll: () => client.get<PaginatedResponse<Item>>(ENDPOINT),
  getById: (id: number) => client.get<Item>(`${ENDPOINT}${id}/`),
  create: (data: CreateItemPayload) => client.post<Item>(ENDPOINT, data),
  update: (id: number, data: CreateItemPayload) =>
    client.put<Item>(`${ENDPOINT}${id}/`, data),
  patch: (id: number, data: Partial<CreateItemPayload>) =>
    client.patch<Item>(`${ENDPOINT}${id}/`, data),
  delete: (id: number) => client.delete(`${ENDPOINT}${id}/`),
};

export default itemsService;
