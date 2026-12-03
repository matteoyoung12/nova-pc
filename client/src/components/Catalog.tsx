import {
  ArrowUpRight,
  Cpu,
  HardDrive,
  MemoryStick,
  MonitorCheck,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useCurrency } from "../context/CurrencyContext";
import {
  categories,
  type Category,
  type Product,
  type ProductDetails,
} from "../services/ProductService";
const icons = [Cpu, MonitorCheck, MemoryStick, HardDrive];
const detailLabels: ReadonlyArray<readonly [string, keyof ProductDetails]> = [
  ["ПЛАТФОРМА", "platform"],
  ["МАТ. ПЛАТА", "motherboard"],
  ["ОХЛАЖДЕНИЕ", "cooling"],
  ["БЛОК ПИТАНИЯ", "powerSupply"],
  ["КОРПУС", "caseType"],
];

interface CatalogProps {
  products: Product[];
  activeCategory: Category;
  setActiveCategory: (category: Category) => void;
  onOrder: (product: Product) => void;
  standalone?: boolean;
  onOpenCatalog?: () => void;
  onHome?: () => void;
}

export function Catalog({
  products,
  activeCategory,
  setActiveCategory,
  onOrder,
  standalone = false,
  onOpenCatalog,
  onHome,
}: CatalogProps) {
  const { formatPrice } = useCurrency();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!selectedProduct) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProduct]);

  const openDetails = (product: Product) => setSelectedProduct(product);
  const orderSelected = (product: Product) => {
    onOrder(product);
    setSelectedProduct(null);
  };

  return (
    <section
      id="catalog"
      className={`fui-grid border-b border-white/10 px-5 ${standalone ? "min-h-screen py-12" : "py-20"} lg:px-10`}
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            {standalone && (
              <button
                onClick={onHome}
                className="mb-5 font-mono text-[10px] tracking-[.22em] text-slate-500 transition hover:text-cyan-200"
              >
                ← НА ГЛАВНУЮ
              </button>
            )}
            <p className="font-mono text-[10px] tracking-[.32em] text-cyan-300">
              СИСТЕМЫ // ГОТОВЫЕ СБОРКИ
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-[-.05em]">
              {standalone ? "ВСЕ ГОТОВЫЕ СБОРКИ." : "ПОПУЛЯРНЫЕ СБОРКИ."}
            </h2>
          </div>
          <div className="max-w-sm font-mono text-[10px] leading-5 text-slate-500">
            <p>
              Каждая серия — инженерный баланс производительности, температуры и
              цены.
            </p>
            {onOpenCatalog && (
              <button
                onClick={onOpenCatalog}
                className="mt-4 border border-cyan-300/40 px-4 py-3 text-cyan-100 transition hover:bg-cyan-300 hover:text-slate-950"
              >
                ВСЕ СБОРКИ →
              </button>
            )}
          </div>
        </div>
        <div className="mt-8 flex overflow-x-auto border-y border-white/10 font-mono text-xs">
          {categories.map((tab, index) => (
            <button
              key={tab}
              onClick={() => setActiveCategory(tab)}
              className={`min-w-32 border-r border-white/10 px-5 py-4 text-left transition ${activeCategory === tab ? "bg-cyan-300 text-slate-950" : "text-slate-500 hover:bg-white/5 hover:text-white"}`}
            >
              <span className="block text-[9px] opacity-60">0{index + 1}</span>
              {tab.toUpperCase()}
            </button>
          ))}
        </div>
        <p className="mt-5 font-mono text-[10px] tracking-wider text-slate-500">
          НАЙДЕНО СБОРОК: {products.length}
        </p>
        <div
          className={`mt-3 grid gap-3 ${standalone ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}
        >
          {products.map((product, productIndex) => (
            <article
              key={product.id}
              onClick={() => openDetails(product)}
              className="cursor-pointer border border-white/10 bg-[#070b17]/75 p-5 transition hover:border-cyan-300/40 hover:bg-cyan-300/[.035] focus:outline-none focus:ring-1 focus:ring-cyan-300/60"
            >
              <div className="flex justify-between font-mono text-[10px]">
                <span className="text-cyan-300">
                  СИСТЕМА // 0{productIndex + 1}
                </span>
                <span className="text-slate-500">
                  {product.badges.join(" / ")}
                </span>
              </div>
              <div className="mt-9 grid gap-5 sm:grid-cols-[1fr_auto]">
                <div>
                  <h3 className="font-display text-3xl font-bold">
                    {product.name}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
                    {product.description}
                  </p>
                </div>
                <p className="font-display text-2xl">
                  {formatPrice(product.price)}
                </p>
              </div>
              <div className="mt-7 grid border border-white/10 sm:grid-cols-2">
                {Object.entries(product.specifications).map(
                  ([key, value], index) => {
                    const Icon = icons[index];
                    return (
                      <div
                        key={key}
                        className="flex items-center gap-3 border-b border-white/10 p-3"
                      >
                        <Icon size={15} className="text-cyan-300" />
                        <span className="font-mono text-[10px] text-slate-500">
                          {key.toUpperCase()}
                        </span>
                        <b className="ml-auto text-xs">{value}</b>
                      </div>
                    );
                  },
                )}
              </div>
              <button
                onClick={(event) => {
                  event.stopPropagation();
                  onOrder(product);
                }}
                className="mt-5 flex w-full items-center justify-between border border-cyan-300/40 px-4 py-3 font-mono text-xs tracking-wider text-cyan-100 transition hover:bg-cyan-300 hover:text-slate-950"
              >
                ДОБАВИТЬ В ЗАЯВКУ <ArrowUpRight size={16} />
              </button>
            </article>
          ))}
        </div>
      </div>
      {selectedProduct && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-[#02040b]/80 p-3 backdrop-blur-sm sm:p-4"
          onClick={() => setSelectedProduct(null)}
          role="presentation"
        >
          <section
            aria-modal="true"
            aria-labelledby="product-details-title"
            role="dialog"
            onClick={(event) => event.stopPropagation()}
            className="grid max-h-[min(40rem,calc(100dvh-1.5rem))] w-full max-w-[40rem] grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden border border-cyan-300/30 bg-[#08111f] shadow-[0_0_70px_rgba(34,211,238,.14)] sm:max-h-[min(40rem,calc(100dvh-2rem))]"
          >
            <header className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
              <div>
                <p className="font-mono text-[10px] tracking-wider text-cyan-300">
                  ДЕТАЛИ СБОРКИ
                </p>
                <h3
                  id="product-details-title"
                  className="mt-1 font-display text-xl font-bold sm:text-2xl"
                >
                  {selectedProduct.name}
                </h3>
              </div>
              <p className="ml-auto shrink-0 whitespace-nowrap font-display text-lg font-bold text-white sm:text-2xl">
                {formatPrice(selectedProduct.price)}
              </p>
              <button
                aria-label="Закрыть характеристики"
                onClick={() => setSelectedProduct(null)}
                className="grid h-9 w-9 shrink-0 place-items-center border border-white/10 text-slate-300 transition hover:border-cyan-300/50 hover:text-cyan-100"
              >
                <X size={18} />
              </button>
            </header>
            <div
              aria-label="Характеристики сборки"
              role="region"
              tabIndex={0}
              className="min-h-0 space-y-3 overflow-y-auto overscroll-contain px-4 py-3 focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-cyan-400 sm:px-5"
            >
              <div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProduct.badges.map((badge) => (
                    <span
                      key={badge}
                      className="border border-cyan-300/30 bg-cyan-300/10 px-2 py-0.5 font-mono text-[10px] text-cyan-100"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-sm leading-5 text-slate-400">
                  {selectedProduct.description}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-px border border-white/10 bg-white/10">
                {Object.entries(selectedProduct.specifications).map(
                  ([key, value], index) => {
                    const Icon = icons[index];
                    return (
                      <div
                        key={key}
                        className="flex gap-2 bg-[#08111f] px-3 py-2"
                      >
                        <Icon
                          size={15}
                          className="mt-0.5 shrink-0 text-cyan-300"
                        />
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] tracking-wider text-slate-400">
                            {key.toUpperCase()}
                          </span>
                          <b className="block text-sm leading-5 text-white">
                            {value}
                          </b>
                        </div>
                      </div>
                    );
                  },
                )}
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[.22em] text-cyan-300">
                  ПОЛНАЯ КОНФИГУРАЦИЯ
                </p>
                <div className="mt-2 grid grid-cols-2 gap-px border border-white/10 bg-white/10">
                  {detailLabels.map(([title, key]) => (
                    <div
                      key={key}
                      className="bg-[#08111f] px-3 py-2 last:col-span-2"
                    >
                      <p className="font-mono text-[10px] tracking-wider text-slate-400">
                        {title}
                      </p>
                      <p className="mt-0.5 text-sm leading-5 text-slate-200">
                        {selectedProduct.details[key]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <div className="border border-cyan-300/20 bg-cyan-300/[.05] px-3 py-2">
                  <p className="font-mono text-[9px] tracking-wider text-cyan-300">
                    ПРОИЗВОДИТЕЛЬНОСТЬ
                  </p>
                  <p className="mt-1 text-sm leading-5 text-slate-200">
                    {selectedProduct.details.performance}
                  </p>
                </div>
                <div className="border border-white/10 px-3 py-2">
                  <p className="font-mono text-[9px] tracking-wider text-slate-400">
                    ДЛЯ ЧЕГО ПОДОЙДЁТ
                  </p>
                  <p className="mt-1 text-sm leading-5 text-slate-200">
                    {selectedProduct.details.purpose}
                  </p>
                </div>
              </div>
              <p className="flex items-center gap-2 font-mono text-[10px] text-slate-400">
                <ShieldCheck size={15} className="shrink-0 text-cyan-300" />
                12 МЕСЯЦЕВ ГАРАНТИИ · СТРЕСС-ТЕСТ · КАБЕЛЬ-МЕНЕДЖМЕНТ
              </p>
            </div>
            <footer className="flex flex-wrap justify-end gap-2 border-t border-white/10 px-4 py-3 sm:px-5">
              <button
                onClick={() => setSelectedProduct(null)}
                className="border border-white/15 px-3 py-2 font-mono text-xs text-slate-300"
              >
                ЗАКРЫТЬ
              </button>
              <button
                onClick={() => orderSelected(selectedProduct)}
                className="flex items-center gap-2 bg-cyan-300 px-3 py-2 font-mono text-xs font-bold text-slate-950"
              >
                ДОБАВИТЬ В ЗАЯВКУ <ArrowUpRight size={16} />
              </button>
            </footer>
          </section>
        </div>
      )}
    </section>
  );
}
