export type NavigationTarget =
  | "shop"
  | "builder"
  | "catalog"
  | "about"
  | "service";

export interface CartItem {
  id?: string;
  name: string;
  price: number;
  description?: string;
}

export interface BuildDraft {
  id?: string;
  name: string;
  componentIds: string[];
  totalPrice?: number;
}

export interface BuilderProps {
  onOrder: (item: CartItem) => void;
  onSave: (build: BuildDraft) => Promise<boolean | void>;
}

export interface ApiErrorResponse {
  error?: { message?: string };
}
