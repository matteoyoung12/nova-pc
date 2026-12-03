import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
const currencies = {
  BYN: { rate: 0.035, locale: "ru-BY" },
  RUB: { rate: 1, locale: "ru-RU" },
  USD: { rate: 0.011, locale: "en-US" },
};
type Currency = keyof typeof currencies;

interface CurrencyContextValue {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatPrice: (value: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function isCurrency(value: string | null): value is Currency {
  return value !== null && Object.hasOwn(currencies, value);
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>(() => {
    const saved = localStorage.getItem("novapc-currency");
    return isCurrency(saved) ? saved : "BYN";
  });
  useEffect(
    () => localStorage.setItem("novapc-currency", currency),
    [currency],
  );
  const value = useMemo(() => {
    const { locale, rate } = currencies[currency];
    const formatter = new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    });
    return {
      currency,
      setCurrency,
      formatPrice: (price: number) => formatter.format(price * rate),
    };
  }, [currency]);
  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}
export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context)
    throw new Error("Компонент должен находиться внутри CurrencyProvider.");
  return context;
}
