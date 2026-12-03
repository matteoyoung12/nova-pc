import {
  ArrowUpRight,
  Cpu,
  HardDrive,
  MemoryStick,
  MonitorCheck,
  ShieldCheck,
  X,
} from "lucide-react";
import { useState } from "react";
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
          className="fixed inset-0 z-[80] grid place-items-center bg-[#02040b]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProduct(null)}
          role="presentation"
        >
          <section
            aria-modal="true"
            aria-labelledby="product-details-title"
            role="dialog"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-3xl border border-cyan-300/30 bg-[#08111f] shadow-[0_0_70px_rgba(34,211,238,.14)]"
          >
            <div className="flex items-start justify-between border-b border-white/10 p-5 sm:p-7">
              <div>
                <p className="font-mono text-[10px] tracking-[.28em] text-cyan-300">
                  NOVA // ДЕТАЛИ СБОРКИ
                </p>
                <h3
                  id="product-details-title"
                  className="mt-3 font-display text-4xl font-bold"
                >
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                aria-label="Закрыть характеристики"
                onClick={() => setSelectedProduct(null)}
                className="grid h-10 w-10 place-items-center border border-white/10 text-slate-300 transition hover:border-cyan-300/50 hover:text-cyan-100"
              >
                <X size={18} />
              </button>
            </div>
            <div className="grid gap-6 p-5 sm:p-7 md:grid-cols-[1fr_auto]">
              <div>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.badges.map((badge) => (
                    <span
                      key={badge}
                      className="border border-cyan-300/30 bg-cyan-300/10 px-2.5 py-1 font-mono text-[10px] text-cyan-100"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
                  {selectedProduct.description}
                </p>
              </div>
              <p className="font-display text-3xl text-white">
                {formatPrice(selectedProduct.price)}
              </p>
            </div>
            <div className="mx-5 grid border border-white/10 sm:mx-7 sm:grid-cols-2">
              {Object.entries(selectedProduct.specifications).map(
                ([key, value], index) => {
                  const Icon = icons[index];
                  return (
                    <div
                      key={key}
                      className="flex items-center gap-3 border-b border-white/10 p-4"
                    >
                      <Icon size={17} className="text-cyan-300" />
                      <span className="font-mono text-[10px] tracking-wider text-slate-500">
                        {key.toUpperCase()}
                      </span>
                      <b className="ml-auto text-right text-sm text-white">
                        {value}
                      </b>
                    </div>
                  );
                },
              )}
            </div>
            <div className="mx-5 mt-5 sm:mx-7">
              <p className="font-mono text-[10px] tracking-[.22em] text-cyan-300">
                ПОЛНАЯ КОНФИГУРАЦИЯ
              </p>
              <div className="mt-3 grid border border-white/10 sm:grid-cols-2">
                {detailLabels.map(([title, key]) => (
                  <div
                    key={key}
                    className="border-b border-white/10 p-4 last:border-b-0"
                  >
                    <p className="font-mono text-[9px] tracking-wider text-slate-500">
                      {title}
                    </p>
                    <p className="mt-2 text-sm text-slate-200">
                      {selectedProduct.details[key]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mx-5 mt-5 grid gap-3 sm:mx-7 sm:grid-cols-2">
              <div className="border border-cyan-300/20 bg-cyan-300/[.05] p-4">
                <p className="font-mono text-[9px] tracking-wider text-cyan-300">
                  ПРОИЗВОДИТЕЛЬНОСТЬ
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-200">
                  {selectedProduct.details.performance}
                </p>
              </div>
              <div className="border border-white/10 p-4">
                <p className="font-mono text-[9px] tracking-wider text-slate-500">
                  ДЛЯ ЧЕГО ПОДОЙДЁТ
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-200">
                  {selectedProduct.details.purpose}
                </p>
              </div>
            </div>
            <p className="mx-5 mt-5 flex items-center gap-2 font-mono text-[10px] text-slate-500 sm:mx-7">
              <ShieldCheck size={15} className="text-cyan-300" />
              12 МЕСЯЦЕВ ГАРАНТИИ · СТРЕСС-ТЕСТ · КАБЕЛЬ-МЕНЕДЖМЕНТ
            </p>
            <div className="flex flex-wrap justify-end gap-3 p-5 sm:p-7">
              <button
                onClick={() => setSelectedProduct(null)}
                className="border border-white/15 px-5 py-3 font-mono text-xs text-slate-300"
              >
                ЗАКРЫТЬ
              </button>
              <button
                onClick={() => orderSelected(selectedProduct)}
                className="flex items-center gap-8 bg-cyan-300 px-5 py-3 font-mono text-xs font-bold text-slate-950"
              >
                ДОБАВИТЬ В ЗАЯВКУ <ArrowUpRight size={16} />
              </button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
