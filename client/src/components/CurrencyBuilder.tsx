import { useCurrency } from "../context/CurrencyContext";
import type { BuilderProps } from "../types";
import { FuturisticBuilder } from "./FuturisticBuilder";

export function CurrencyBuilder(props: BuilderProps) {
  const { currency } = useCurrency();
  return <FuturisticBuilder key={currency} {...props} />;
}
