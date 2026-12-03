import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  Heart,
  ShoppingBag,
  Sparkles,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { defaultSelection, order, parts } from "./Builder";
import type {
  BuildSelection,
  Part,
  PartCatalog,
  PartCategory,
} from "./Builder";
import { useCurrency } from "../context/CurrencyContext";
import type { BuilderProps } from "../types";

const clone = Object.fromEntries(
  order.map((key) => [key, [...parts[key]]]),
) as PartCatalog;
const add = (
  variants: Part[],
  sourceId: string,
  id: string,
  name: string,
  price: number,
  note?: string,
) => {
  const source = variants.find((item) => item.id === sourceId);
  if (!source) throw new Error(`Не найден исходный компонент ${sourceId}`);
  variants.push({
    ...source,
    id,
    name,
    price,
    note: note ?? source.note,
    saveId: source.id,
  });
};
type ExtraPart = [
  id: string,
  sourceId: string,
  name: string,
  price: number,
  note: string,
];
const extra: Partial<Record<PartCategory, ExtraPart[]>> = {
  CPU: [
    ["cpu-7500f", "cpu-7600", "AMD Ryzen 5 7500F", 15990, "6 CORES / AM5"],
    ["cpu-7600x", "cpu-7600", "AMD Ryzen 5 7600X", 21990, "6 CORES / AM5"],
    ["cpu-7800x3d", "cpu-7700", "AMD Ryzen 7 7800X3D", 43990, "8 CORES / AM5"],
    ["cpu-9700x", "cpu-7700", "AMD Ryzen 7 9700X", 38990, "8 CORES / AM5"],
    [
      "cpu-14400f",
      "cpu-12400",
      "Intel Core i5-14400F",
      18990,
      "10 CORES / LGA1700",
    ],
    [
      "cpu-14500",
      "cpu-14600",
      "Intel Core i5-14500",
      22990,
      "14 CORES / LGA1700",
    ],
    [
      "cpu-14700f",
      "cpu-14600",
      "Intel Core i7-14700F",
      34990,
      "20 CORES / LGA1700",
    ],
    [
      "cpu-14700k",
      "cpu-14600",
      "Intel Core i7-14700K",
      41990,
      "20 CORES / LGA1700",
    ],
  ],
  GPU: [
    ["gpu-3060", "gpu-4060", "GeForce RTX 3060", 27990, "12 GB / DLSS"],
    ["gpu-4060ti", "gpu-4060", "GeForce RTX 4060 Ti", 43990, "8 GB / DLSS 3"],
    ["gpu-4070", "gpu-4070", "GeForce RTX 4070", 58990, "12 GB / DLSS 3"],
    ["gpu-4070ti", "gpu-4070", "GeForce RTX 4070 Ti", 79990, "12 GB / DLSS 3"],
    ["gpu-rx7600", "gpu-4060", "Radeon RX 7600", 31990, "8 GB / RDNA 3"],
    ["gpu-7700oc", "gpu-7700", "Radeon RX 7700 XT OC", 52990, "12 GB / RDNA 3"],
    ["gpu-7800oc", "gpu-7800", "Radeon RX 7800 XT OC", 62990, "16 GB / RDNA 3"],
    [
      "gpu-4080",
      "gpu-7800",
      "GeForce RTX 4080 SUPER",
      129990,
      "16 GB / DLSS 3",
    ],
  ],
  BOARD: [
    [
      "mb-b650e",
      "mb-b650",
      "ASUS ROG STRIX B650E-F",
      32990,
      "AM5 / DDR5 / ATX",
    ],
    ["mb-x670", "mb-b650", "MSI MAG X670E TOMAHAWK", 39990, "AM5 / DDR5 / ATX"],
    [
      "mb-b650i",
      "mb-b650m",
      "ASRock B650I Lightning",
      24990,
      "AM5 / DDR5 / mATX",
    ],
    ["mb-a620", "mb-b650m", "GIGABYTE A620M S2H", 9990, "AM5 / DDR5 / mATX"],
    [
      "mb-z790",
      "mb-b760m",
      "ASUS PRIME Z790-P",
      27990,
      "LGA1700 / DDR5 / mATX",
    ],
    [
      "mb-b760",
      "mb-b760m",
      "MSI MAG B760 TOMAHAWK",
      21990,
      "LGA1700 / DDR5 / mATX",
    ],
    [
      "mb-b660i",
      "mb-b660",
      "ASRock B660M Steel Legend",
      15990,
      "LGA1700 / DDR4 / mATX",
    ],
    ["mb-h610", "mb-b660", "GIGABYTE H610M H", 8990, "LGA1700 / DDR4 / mATX"],
  ],
  RAM: [
    [
      "ram-ddr5-24",
      "ram-ddr5-16",
      "Kingston Fury 24 GB",
      9490,
      "DDR5 / 6000 MT/s",
    ],
    [
      "ram-ddr5-48",
      "ram-ddr5-32",
      "Corsair Vengeance 48 GB",
      18490,
      "DDR5 / 6000 MT/s",
    ],
    [
      "ram-ddr5-64",
      "ram-ddr5-32",
      "G.Skill Trident Z5 64 GB",
      25990,
      "DDR5 / 6400 MT/s",
    ],
    [
      "ram-ddr5-96",
      "ram-ddr5-32",
      "Kingston Renegade 96 GB",
      39990,
      "DDR5 / 6400 MT/s",
    ],
    [
      "ram-ddr4-24",
      "ram-ddr4-16",
      "Kingston Fury 24 GB",
      6990,
      "DDR4 / 3600 MT/s",
    ],
    [
      "ram-ddr4-32k",
      "ram-ddr4-32",
      "Corsair Vengeance 32 GB",
      8990,
      "DDR4 / 3600 MT/s",
    ],
    [
      "ram-ddr4-64",
      "ram-ddr4-32",
      "G.Skill Ripjaws 64 GB",
      15990,
      "DDR4 / 3600 MT/s",
    ],
    [
      "ram-ddr4-128",
      "ram-ddr4-32",
      "Kingston Fury 128 GB",
      27990,
      "DDR4 / 3200 MT/s",
    ],
  ],
  STORAGE: [
    ["ssd-1t-980", "ssd-1tb", "Samsung 980 PRO 1 TB", 9990, "NVME / PCIE 4.0"],
    [
      "ssd-1t-sn850",
      "ssd-1tb",
      "WD Black SN850X 1 TB",
      10990,
      "NVME / PCIE 4.0",
    ],
    ["ssd-2t-990", "ssd-2tb", "Samsung 990 PRO 2 TB", 20990, "NVME / PCIE 4.0"],
    [
      "ssd-2t-sn850",
      "ssd-2tb",
      "WD Black SN850X 2 TB",
      18990,
      "NVME / PCIE 4.0",
    ],
    ["ssd-4t-990", "ssd-2tb", "Samsung 990 PRO 4 TB", 39990, "NVME / PCIE 4.0"],
    [
      "ssd-4t-crucial",
      "ssd-2tb",
      "Crucial T500 4 TB",
      34990,
      "NVME / PCIE 4.0",
    ],
    ["hdd-4tb", "hdd-2tb", "Seagate IronWolf 4 TB", 9990, "HDD / ARCHIVE"],
    ["hdd-8tb", "hdd-2tb", "WD Red Plus 8 TB", 19990, "HDD / ARCHIVE"],
  ],
  PSU: [
    ["psu-600", "psu-550", "Deepcool PK600D", 6990, "600W / 80 PLUS"],
    ["psu-700", "psu-650", "be quiet! Pure Power 12 M", 12990, "700W / GOLD"],
    ["psu-750x", "psu-750", "Deepcool PX750G", 14990, "750W / GOLD"],
    ["psu-850x", "psu-850", "Corsair RM850x", 18990, "850W / GOLD"],
    [
      "psu-1000",
      "psu-850",
      "be quiet! Straight Power 12",
      25990,
      "1000W / GOLD",
    ],
    ["psu-1000x", "psu-850", "Corsair RM1000x", 28990, "1000W / GOLD"],
    ["psu-1200", "psu-850", "Seasonic Vertex GX-1200", 34990, "1200W / GOLD"],
    ["psu-1600", "psu-850", "Corsair AX1600i", 49990, "1600W / TITANIUM"],
  ],
  CASE: [
    ["case-pop", "case-air", "Fractal Design Pop Air", 9490, "ATX / AIRFLOW"],
    ["case-4000d", "case-air", "Corsair 4000D Airflow", 11990, "ATX / AIRFLOW"],
    ["case-h6", "case-nzxt", "NZXT H6 Flow", 15990, "ATX / FLOW"],
    ["case-north", "case-nzxt", "Fractal Design North", 18990, "ATX / FLOW"],
    ["case-ap201", "case-q300", "ASUS Prime AP201", 9990, "mATX / MESH"],
    ["case-a3", "case-q300", "Lian Li A3-mATX", 11990, "mATX / MESH"],
    ["case-ch370", "case-q300", "Deepcool CH370", 6990, "mATX / AIRFLOW"],
    ["case-lancool", "case-air", "Lian Li LANCOOL 216", 13990, "ATX / AIRFLOW"],
  ],
  COOLER: [
    ["cooler-ak400", "cooler-ag400", "Deepcool AK400", 2990, "TOWER / 155 MM"],
    [
      "cooler-pa120",
      "cooler-ag400",
      "Thermalright PA120",
      4990,
      "DUAL TOWER / 157 MM",
    ],
    [
      "cooler-darkrock",
      "cooler-noctua",
      "be quiet! Dark Rock 5",
      7290,
      "SILENT / 161 MM",
    ],
    [
      "cooler-nh15",
      "cooler-ak620",
      "Noctua NH-D15",
      11990,
      "DUAL TOWER / 160 MM",
    ],
    ["cooler-ls520", "cooler-ag400", "Deepcool LS520 SE", 8990, "AIO / 240 MM"],
    [
      "cooler-ls720",
      "cooler-ak620",
      "Deepcool LS720 SE",
      11990,
      "AIO / 360 MM",
    ],
    ["cooler-kraken", "cooler-ak620", "NZXT Kraken 240", 15990, "AIO / 240 MM"],
    [
      "cooler-liquid",
      "cooler-ag400",
      "Arctic Liquid Freezer III",
      10990,
      "AIO / 240 MM",
    ],
  ],
};
order.forEach((key) =>
  extra[key]?.forEach(([id, source, name, price, note]) =>
    add(clone[key], source, id, name, price, note),
  ),
);
const variants: [PartCategory, string, [string, string, number][]][] = [
  [
    "BOARD",
    "mb-b650m",
    [
      ["mb-b650-a", "ASUS PRIME B650M-A", 14990],
      ["mb-b650-b", "MSI B650 GAMING PLUS", 19990],
      ["mb-b650-c", "GIGABYTE B650 EAGLE AX", 18990],
      ["mb-b650-d", "ASRock B650M PG Riptide", 21990],
    ],
  ],
  [
    "BOARD",
    "mb-b760m",
    [
      ["mb-b760-a", "ASUS TUF B760M-PLUS", 18990],
      ["mb-b760-b", "MSI PRO B760-P WIFI", 17490],
      ["mb-b760-c", "GIGABYTE B760 GAMING X", 20990],
      ["mb-b760-d", "ASRock B760M PG Sonic", 23990],
    ],
  ],
  [
    "RAM",
    "ram-ddr5-32",
    [
      ["ram-ddr5-a", "TeamGroup T-Force 32 GB", 11990],
      ["ram-ddr5-b", "ADATA XPG Lancer 32 GB", 12990],
      ["ram-ddr5-c", "Patriot Viper Venom 48 GB", 17990],
      ["ram-ddr5-d", "Corsair Dominator 64 GB", 29990],
    ],
  ],
  [
    "RAM",
    "ram-ddr4-32",
    [
      ["ram-ddr4-a", "TeamGroup T-Force 32 GB", 7990],
      ["ram-ddr4-b", "ADATA XPG Spectrix 32 GB", 8990],
      ["ram-ddr4-c", "Patriot Viper Steel 64 GB", 14990],
      ["ram-ddr4-d", "Corsair Vengeance LPX 64 GB", 16990],
    ],
  ],
  [
    "COOLER",
    "cooler-ag400",
    [
      ["cooler-a", "ID-Cooling SE-224-XTS", 2490],
      ["cooler-b", "Thermalright Assassin X", 2990],
      ["cooler-c", "Cooler Master Hyper 212", 3990],
      ["cooler-d", "Jonsbo CR-1000 EVO", 3490],
    ],
  ],
];
variants.forEach(([key, source, list]) =>
  list.forEach(([suffix, name, price]) =>
    add(clone[key], source, suffix, name, price),
  ),
);
const label = {
  CPU: "ПРОЦЕССОР",
  GPU: "ВИДЕОКАРТА",
  BOARD: "МАТЕРИНСКАЯ ПЛАТА",
  RAM: "ОПЕРАТИВНАЯ ПАМЯТЬ",
  STORAGE: "НАКОПИТЕЛЬ",
  PSU: "БЛОК ПИТАНИЯ",
  CASE: "КОРПУС",
  COOLER: "ОХЛАЖДЕНИЕ",
};
const sortLabels = [
  ["recommended", "СОВМЕСТИМЫЕ СНАЧАЛА"],
  ["price-up", "СНАЧАЛА ДЕШЕВЛЕ"],
  ["price-down", "СНАЧАЛА ДОРОЖЕ"],
] as const;
type SortMode = (typeof sortLabels)[number][0];
const EDIT_STORAGE_KEY = "novapc-builder-edit";
const pick = <Item extends Part>(active: Item, list: Item[]) =>
  list.find((item) => item.id === active?.id) || list[0];
const watts = (state: BuildSelection) =>
  Math.ceil(
    (60 +
      Object.values(state).reduce((sum, item) => sum + (item.power || 0), 0)) *
      1.2,
  );
function normalize(draft: BuildSelection): BuildSelection {
  const board = pick(
    draft.BOARD,
    clone.BOARD.filter((item) => item.socket === draft.CPU.socket),
  );
  const ram = pick(
    draft.RAM,
    clone.RAM.filter((item) => item.memory === board.memory),
  );
  const pcCase = pick(
    draft.CASE,
    clone.CASE.filter(
      (item) =>
        item.factors.includes(board.factor) &&
        item.gpuLength >= draft.GPU.length,
    ),
  );
  const cooler = pick(
    draft.COOLER,
    clone.COOLER.filter((item) => item.height <= pcCase.coolerHeight),
  );
  const state = {
    ...draft,
    BOARD: board,
    RAM: ram,
    CASE: pcCase,
    COOLER: cooler,
  };
  const result = {
    ...state,
    PSU: pick(
      draft.PSU,
      clone.PSU.filter((item) => item.wattage >= watts(state)),
    ),
  };
  localStorage.setItem("novapc-builder", JSON.stringify(result));
  return result;
}
const compatibilityRules: {
  [K in PartCategory]?: (
    item: BuildSelection[K],
    state: BuildSelection,
  ) => string | null;
} = {
  BOARD: (item, state) =>
    item.socket !== state.CPU.socket ? `Нужен сокет ${state.CPU.socket}` : null,
  RAM: (item, state) =>
    item.memory !== state.BOARD.memory
      ? `Плата поддерживает ${state.BOARD.memory}`
      : null,
  CASE: (item, state) =>
    !item.factors.includes(state.BOARD.factor) ||
    item.gpuLength < state.GPU.length
      ? "Не подходит по форм-фактору или длине видеокарты"
      : null,
  COOLER: (item, state) =>
    item.height > state.CASE.coolerHeight
      ? `Корпус поддерживает кулер до ${state.CASE.coolerHeight} мм`
      : null,
  PSU: (item, state) =>
    item.wattage < watts(state) ? `Нужно не менее ${watts(state)} Вт` : null,
};

function getOptions<K extends PartCategory>(
  key: K,
  state: BuildSelection,
  sortMode: SortMode,
) {
  const items: BuildSelection[K][] = clone[key];
  return items
    .map((item) => ({
      item,
      reason: compatibilityRules[key]?.(item, state) ?? null,
    }))
    .sort((a, b) => {
      const byPrice = a.item.price - b.item.price;
      if (sortMode === "price-up") return byPrice;
      if (sortMode === "price-down") return -byPrice;
      return Number(Boolean(a.reason)) - Number(Boolean(b.reason)) || byPrice;
    });
}
interface EditedBuild {
  id: string;
  name: string;
  componentIds: string[];
}

function restorePart<K extends PartCategory>(
  draft: BuildSelection,
  key: K,
  componentId: string,
) {
  const items: BuildSelection[K][] = clone[key];
  const part = items.find(
    (item) => item.id === componentId || item.saveId === componentId,
  );
  if (part) draft[key] = part;
}

const initialBuilder = ((): {
  selected: BuildSelection;
  edit: EditedBuild | null;
} => {
  const fallback = () => normalize(defaultSelection(clone));
  try {
    const edit: EditedBuild | null = JSON.parse(
      localStorage.getItem(EDIT_STORAGE_KEY) ?? "null",
    );
    if (edit?.id && Array.isArray(edit.componentIds)) {
      const draft = defaultSelection(clone);
      edit.componentIds.forEach((componentId) => {
        const category = order.find((key) =>
          clone[key].some(
            (item) => item.id === componentId || item.saveId === componentId,
          ),
        );
        if (!category) return;
        restorePart(draft, category, componentId);
      });
      return { selected: normalize(draft), edit };
    }
    const saved: BuildSelection | null = JSON.parse(
      localStorage.getItem("novapc-builder") ?? "null",
    );
    if (saved) return { selected: normalize(saved), edit: null };
  } catch {}
  return { selected: fallback(), edit: null };
})();

export function FuturisticBuilder({ onOrder, onSave }: BuilderProps) {
  const { formatPrice } = useCurrency();
  const [selected, setSelected] = useState(initialBuilder.selected),
    [page, setPage] = useState<Partial<Record<PartCategory, number>>>({}),
    [saving, setSaving] = useState(false),
    [sortMode, setSortMode] = useState<SortMode>("recommended"),
    [sortOpen, setSortOpen] = useState(false),
    [editing, setEditing] = useState(initialBuilder.edit),
    [compatibilityNotice, setCompatibilityNotice] = useState("");
  const options = useMemo(
    () =>
      Object.fromEntries(
        order.map((key) => [key, getOptions(key, selected, sortMode)]),
      ),
    [selected, sortMode],
  );
  const price = useMemo(
    () => Object.values(selected).reduce((sum, item) => sum + item.price, 0),
    [selected],
  );
  const required = watts(selected);
  const choose = (key: PartCategory, item: Part) => {
    const next = normalize({ ...selected, [key]: item });
    const adjusted = order.filter(
      (category) =>
        category !== key && selected[category].id !== next[category].id,
    );
    setSelected(next);
    setCompatibilityNotice(
      adjusted.length
        ? `Совместимость сохранена: автоматически изменено — ${adjusted.map((category) => label[category].toLowerCase()).join(", ")}.`
        : `${label[key]} совместим с текущей конфигурацией.`,
    );
    setPage((current) => ({
      ...current,
      [key]: Math.floor(
        options[key].findIndex((entry) => entry.item.id === item.id) / 4,
      ),
    }));
  };
  const slide = (key: PartCategory, delta: number) =>
    setPage((current) => ({
      ...current,
      [key]: Math.max(
        0,
        Math.min(
          Math.ceil(options[key].length / 4) - 1,
          (current[key] || 0) + delta,
        ),
      ),
    }));
  const save = async () => {
    setSaving(true);
    const saved = await onSave({
      id: editing?.id,
      name: editing?.name || "NOVA CUSTOM // 01",
      componentIds: order.map(
        (key) => selected[key].saveId || selected[key].id,
      ),
      totalPrice: price,
    });
    if (saved && editing) {
      localStorage.removeItem(EDIT_STORAGE_KEY);
      setEditing(null);
      setCompatibilityNotice("Сборка и её цена обновлены в личном кабинете.");
    }
    setSaving(false);
  };
  return (
    <main className="fui-grid min-h-screen px-4 py-8 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1500px]">
        <header className="border-b border-cyan-200/20 pb-7">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="font-mono text-[10px] font-bold tracking-[.34em] text-cyan-300">
                NOVA // КОНФИГУРАТОР
              </p>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-[-.05em] sm:text-5xl">
                {editing ? "РЕДАКТИРУЙТЕ СБОРКУ." : "СОБЕРИТЕ СВОЙ ПК."}
              </h1>
            </div>
            <div className="border border-white/10 bg-black/20 px-4 py-3 font-mono text-[10px] tracking-wider text-cyan-200">
              {required} ВТ // ПРОВЕРЕНО
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-2xl text-sm leading-6 text-slate-400">
              Выбирайте детали по шагам. Неподходящие варианты остаются видны,
              но помечаются причиной — так вы понимаете, почему их нельзя
              добавить.
            </p>
            <div className="relative font-mono text-[10px]">
              <button
                type="button"
                aria-expanded={sortOpen}
                onClick={() => setSortOpen((open) => !open)}
                className="flex items-center gap-3 border border-white/10 bg-black/20 px-3 py-2 text-slate-400 transition hover:border-cyan-300/50 hover:text-cyan-100"
              >
                <span>СОРТИРОВКА</span>
                <span className="text-cyan-100">
                  {sortLabels.find(([mode]) => mode === sortMode)?.[1]}
                </span>
                <ChevronDown
                  size={14}
                  className={`text-cyan-300 transition ${sortOpen ? "rotate-180" : ""}`}
                />
              </button>
              {sortOpen && (
                <div className="absolute right-0 top-[calc(100%+6px)] z-30 min-w-full overflow-hidden border border-cyan-300/30 bg-[#08111f] p-1 shadow-[0_14px_35px_rgba(0,0,0,.45)]">
                  {sortLabels.map(([value, title]) => (
                    <button
                      type="button"
                      key={value}
                      onClick={() => {
                        setSortMode(value);
                        setPage({});
                        setSortOpen(false);
                      }}
                      className={`block w-full whitespace-nowrap px-3 py-2.5 text-left transition ${sortMode === value ? "bg-cyan-300 text-slate-950" : "text-slate-300 hover:bg-cyan-300/10 hover:text-cyan-100"}`}
                    >
                      {title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          {compatibilityNotice && (
            <p className="mt-4 border-l-2 border-cyan-300 bg-cyan-300/[.06] px-3 py-2 text-xs text-cyan-100">
              {compatibilityNotice}
            </p>
          )}
        </header>
        <div className="mt-7 grid gap-6 xl:grid-cols-[1fr_360px]">
          <section className="space-y-2">
            {order.map((key, index) => {
              const currentPage = Math.min(
                  page[key] || 0,
                  Math.ceil(options[key].length / 4) - 1,
                ),
                items = options[key].slice(
                  currentPage * 4,
                  currentPage * 4 + 4,
                ),
                max = Math.ceil(options[key].length / 4),
                compatibleCount = options[key].filter(
                  (option) => !option.reason,
                ).length;
              return (
                <div
                  key={key}
                  className="grid border border-white/10 bg-[#070b17]/65 lg:grid-cols-[154px_1fr]"
                >
                  <div className="border-b border-white/10 px-4 py-4 lg:border-b-0 lg:border-r">
                    <span className="font-mono text-[10px] tracking-[.22em] text-cyan-300">
                      0{index + 1}
                    </span>
                    <h2 className="mt-2 text-sm font-bold tracking-[.08em]">
                      {label[key]}
                    </h2>
                    <p className="mt-2 font-mono text-[9px] text-slate-500">
                      {compatibleCount}/{options[key].length} ПОДХОДЯТ
                    </p>
                    <div className="mt-4 flex gap-1">
                      <button
                        aria-label={`Предыдущие варианты ${label[key]}`}
                        onClick={() => slide(key, -1)}
                        disabled={!currentPage}
                        className="grid h-7 w-7 place-items-center border border-white/10 disabled:opacity-20"
                      >
                        <ChevronLeft size={15} />
                      </button>
                      <button
                        aria-label={`Следующие варианты ${label[key]}`}
                        onClick={() => slide(key, 1)}
                        disabled={currentPage === max - 1}
                        className="grid h-7 w-7 place-items-center border border-white/10 disabled:opacity-20"
                      >
                        <ChevronRight size={15} />
                      </button>
                      <span className="ml-1 self-center font-mono text-[9px] text-slate-600">
                        {currentPage + 1}/{max}
                      </span>
                    </div>
                  </div>
                  <div className="grid gap-px bg-white/10 sm:grid-cols-2 xl:grid-cols-4">
                    {items.map(({ item, reason }) => {
                      const active = selected[key].id === item.id;
                      const unavailable = Boolean(reason) && !active;
                      return (
                        <button
                          disabled={unavailable}
                          onClick={() => choose(key, item)}
                          key={item.id}
                          className={`relative min-h-25 bg-[#070b17] px-4 py-4 text-left transition ${active ? "bg-cyan-300/[.09]" : unavailable ? "cursor-not-allowed opacity-40" : "hover:bg-white/[.045]"}`}
                        >
                          <span
                            className={`absolute left-0 top-0 h-full w-px ${active ? "bg-cyan-300" : "bg-transparent"}`}
                          />
                          <span className="block pr-5 text-sm font-semibold leading-5">
                            {item.name}
                          </span>
                          <span className="mt-2 block font-mono text-[10px] tracking-wide text-slate-500">
                            {unavailable
                              ? `НЕ СОВМЕСТИМ: ${reason}`
                              : item.note}
                          </span>
                          <span
                            className={`mt-3 block font-mono text-xs ${active ? "text-cyan-200" : "text-slate-300"}`}
                          >
                            {item.price ? formatPrice(item.price) : "INCLUDED"}
                          </span>
                          {active && (
                            <Check
                              className="absolute right-3 top-3 text-cyan-300"
                              size={15}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>
          <aside className="h-max border border-cyan-200/25 bg-[#090e1d]/90 p-5 shadow-[0_0_55px_rgba(34,211,238,.08)] backdrop-blur-xl xl:sticky xl:top-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-[10px] tracking-[.28em] text-cyan-300">
                  ТЕКУЩАЯ СБОРКА
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold">
                  NOVA // 01
                </h2>
              </div>
              <Sparkles size={19} className="text-cyan-300" />
            </div>
            <div className="mt-5 border-y border-white/10 py-4 font-mono text-xs text-cyan-100">
              <span className="flex items-center gap-2">
                <Zap size={15} className="text-amber-200" />
                НУЖНО {required} ВТ / УСТАНОВЛЕНО {selected.PSU.wattage} ВТ
              </span>
            </div>
            <dl className="my-4">
              {order.map((key) => (
                <div
                  key={key}
                  className="grid grid-cols-[74px_1fr] gap-3 border-b border-white/5 py-2.5"
                >
                  <dt className="font-mono text-[9px] tracking-wider text-slate-600">
                    {key}
                  </dt>
                  <dd className="text-right text-xs leading-4 text-slate-200">
                    {selected[key].name}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="border border-white/10 bg-black/25 p-4">
              <p className="font-mono text-[9px] tracking-[.2em] text-slate-500">
                СТОИМОСТЬ СИСТЕМЫ
              </p>
              <b className="mt-2 block font-display text-3xl tracking-tight">
                {formatPrice(price)}
              </b>
            </div>
            <button
              onClick={() => onOrder({ name: "Кастомная сборка", price })}
              className="mt-4 flex w-full items-center justify-between bg-cyan-300 px-4 py-3.5 font-mono text-xs font-bold tracking-wider text-slate-950"
            >
              <span>ДОБАВИТЬ В ЗАЯВКУ</span>
              <ShoppingBag size={17} />
            </button>
            <button
              disabled={saving}
              onClick={save}
              className="mt-2 flex w-full items-center justify-between border border-white/15 px-4 py-3.5 font-mono text-xs tracking-wider text-slate-200 disabled:opacity-50"
            >
              <span>
                {saving
                  ? "СОХРАНЯЕМ..."
                  : editing
                    ? "СОХРАНИТЬ ИЗМЕНЕНИЯ"
                    : "СОХРАНИТЬ В ПРОФИЛЬ"}
              </span>
              <Heart size={16} />
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}
