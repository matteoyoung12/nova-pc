import type { CartItem } from "./types";

export const CART_STORAGE_KEY = "novapc-order-draft";
export const OPEN_ORDER_STORAGE_KEY = "novapc-open-order";

function isCartItem(value: unknown): value is CartItem {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string" &&
    "price" in value &&
    typeof value.price === "number" &&
    (!("id" in value) || typeof value.id === "string") &&
    (!("description" in value) || typeof value.description === "string")
  );
}

export function readSavedCart(): CartItem[] {
  try {
    const saved: unknown = JSON.parse(
      localStorage.getItem(CART_STORAGE_KEY) ?? "[]",
    );
    return Array.isArray(saved) ? saved.filter(isCartItem) : [];
  } catch {
    return [];
  }
}
