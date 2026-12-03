import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import "./hologram.css";
import "./hologram-override.css";
const asset = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;
const systems = [
  {
    name: "NOVA CYAN",
    image: asset("nova-cyan-cutout.png"),
    mode: "2K // NEON FLOW",
    specs: ["R7 7700", "RTX 4070 S", "32 GB", "2 TB"],
  },
  {
    name: "NOVA WHITE",
    image: asset("nova-white-cutout.png"),
    mode: "SILENT // CREATOR",
    specs: ["R9 7900", "RTX 4070 Ti", "64 GB", "2 TB"],
  },
  {
    name: "NOVA RGB",
    image: asset("nova-rgb-replacement-cutout.png"),
    mode: "4K // SPECTRUM",
    specs: ["R7 7800X3D", "RTX 4080 S", "64 GB", "4 TB"],
  },
];
interface HeroSectionProps {
  onBuild: () => void;
  onCatalog: () => void;
}

export function HeroSection({ onBuild, onCatalog }: HeroSectionProps) {
  const [active, setActive] = useState(0),
    system = systems[active],
    move = (d: number) =>
      setActive((i) => (i + d + systems.length) % systems.length);
  return (
    <section className="fui-grid border-b border-white/10">
      <div className="mx-auto grid min-h-[620px] max-w-[1500px] gap-8 px-5 py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-10">
        <div className="flex flex-col justify-center">
          <p className="font-mono text-[10px] font-bold tracking-[.32em] text-cyan-300">
            NOVA // PERFORMANCE SYSTEMS
          </p>
          <h1 className="mt-5 font-display text-5xl font-bold leading-[.9] tracking-[-.06em] sm:text-7xl">
            ВАШ НОВЫЙ
            <br />
            <span className="text-cyan-300">СИГНАЛ.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-slate-400">
            Готовые ПК и конфигурации под ваши игры, разрешение и бюджет. Только
            совместимые компоненты, реальная производительность, честная цена.
          </p>
          <div className="mt-9 flex flex-wrap gap-2">
            <button
              onClick={onCatalog}
              className="flex items-center gap-8 bg-cyan-300 px-5 py-3.5 font-mono text-xs font-bold tracking-wider text-slate-950"
            >
              ВЫБРАТЬ ПК <ArrowUpRight size={17} />
            </button>
            <button
              onClick={onBuild}
              className="border border-white/15 px-5 py-3.5 font-mono text-xs tracking-wider text-slate-200"
            >
              СОБРАТЬ САМОСТОЯТЕЛЬНО
            </button>
          </div>
          <div className="mt-12 grid max-w-xl grid-cols-3 border border-white/10 font-mono text-[10px]">
            <span className="border-r border-white/10 p-4 text-slate-500">
              <b className="block text-base text-white">12 МЕС.</b>ГАРАНТИЯ
            </span>
            <span className="border-r border-white/10 p-4 text-slate-500">
              <b className="block text-base text-white">4 ЧАСА</b>СТРЕСС-ТЕСТ
            </span>
            <span className="p-4 text-slate-500">
              <b className="block text-base text-white">1–3 ДНЯ</b>СБОРКА
            </span>
          </div>
        </div>
        <div className="flex items-center">
          <div className="relative w-full overflow-hidden border border-cyan-300/25 bg-[#07101d]/75 p-1 shadow-[0_0_80px_rgba(34,211,238,.17)]">
            <div className="absolute inset-0 holo-scan opacity-50" />
            <div className="relative border border-white/10 p-5 sm:p-7">
              <div className="flex justify-between font-mono text-[10px]">
                <span className="text-cyan-300">SYSTEM // {system.name}</span>
                <span className="text-emerald-300">● ONLINE</span>
              </div>
              <div className="relative mt-5 grid min-h-[315px] place-items-center overflow-hidden">
                <div className="absolute h-52 w-52 rounded-full bg-cyan-300/15 blur-3xl" />
                <img
                  src={system.image}
                  alt={`Игровой компьютер ${system.name}`}
                  className="relative z-10 max-h-75 w-auto object-contain mix-blend-screen drop-shadow-[0_0_22px_rgba(34,211,238,.75)] holo-pc"
                />
                <span className="absolute bottom-5 left-1/2 h-px w-3/4 -translate-x-1/2 bg-cyan-300/60 shadow-[0_0_15px_rgba(34,211,238,1)]" />
              </div>
              <div className="grid grid-cols-4 border border-white/10 font-mono text-[10px]">
                {["CPU", "GPU", "RAM", "SSD"].map((label, index) => (
                  <span
                    key={label}
                    className="border-r border-white/10 p-3 text-slate-500 last:border-r-0"
                  >
                    {label}
                    <b className="mt-1 block text-white">
                      {system.specs[index]}
                    </b>
                  </span>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between">
                <button
                  onClick={() => move(-1)}
                  aria-label="Предыдущая сборка"
                  className="grid h-9 w-9 place-items-center border border-white/10 text-cyan-200"
                >
                  <ChevronLeft size={17} />
                </button>
                <p className="font-mono text-[10px] text-slate-500">
                  {system.mode} // {active + 1}/{systems.length}
                </p>
                <button
                  onClick={() => move(1)}
                  aria-label="Следующая сборка"
                  className="grid h-9 w-9 place-items-center border border-white/10 text-cyan-200"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
              <p className="mt-5 flex items-center gap-2 font-mono text-[10px] text-slate-500">
                <ShieldCheck size={14} className="text-cyan-300" />
                НАСТРОЕНО И ПРОТЕСТИРОВАНО
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
