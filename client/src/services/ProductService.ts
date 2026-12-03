import type { CartItem } from "../types";

export const categories = ["Standard", "Pro", "Ultra", "Extreme"] as const;
export type Category = (typeof categories)[number];

export interface ProductDetails {
  platform: string;
  motherboard: string;
  powerSupply: string;
  cooling: string;
  caseType: string;
  performance: string;
  purpose: string;
}

interface ProductEntry extends CartItem {
  id: string;
  category: Category;
  description: string;
  badges: string[];
  specifications: { cpu: string; gpu: string; ram: string; ssd: string };
}

export interface Product extends ProductEntry {
  details: ProductDetails;
}

const tierDetails = {
  Standard: {
    powerSupply: "650 Вт, 80 PLUS Bronze",
    cooling: "Башенное охлаждение",
    caseType: "Корпус с сетчатой фронтальной панелью",
    performance: "Full HD / высокий FPS в сетевых играх",
    purpose: "Киберспорт, популярные игры, первые стримы",
  },
  Pro: {
    powerSupply: "750 Вт, 80 PLUS Gold",
    cooling: "Тихое башенное охлаждение",
    caseType: "Airflow-корпус со стеклянной боковой панелью",
    performance: "2K / высокие настройки и стабильный стриминг",
    purpose: "Игры в 1440p, монтаж, работа с графикой",
  },
  Ultra: {
    powerSupply: "850 Вт, 80 PLUS Gold",
    cooling: "СЖО 240–360 мм",
    caseType: "Премиальный корпус с усиленным охлаждением",
    performance: "4K / ультра-настройки и творческие задачи",
    purpose: "4K-гейминг, 3D, монтаж и VR",
  },
  Extreme: {
    powerSupply: "1000 Вт, 80 PLUS Gold",
    cooling: "СЖО 360 мм",
    caseType: "Флагманский корпус с максимальным воздушным потоком",
    performance: "4K / максимальные настройки и тяжёлый рендер",
    purpose: "4K, VR, 3D-рендер, AI-задачи и производство контента",
  },
};

function getDetails(product: ProductEntry): ProductDetails {
  const platform = product.specifications.cpu.includes("Core")
    ? "Intel LGA1700 / DDR5"
    : "AMD AM5 / DDR5";
  return {
    platform,
    motherboard: product.specifications.cpu.includes("Core")
      ? "Чипсет B760 / Z790"
      : "Чипсет B650 / X670",
    ...tierDetails[product.category],
  };
}

export class ProductService {
  #products: ProductEntry[] = [
    {
      id: "s-one",
      category: "Standard",
      name: "NOVA S1",
      price: 89990,
      description: "Чистый Full HD-гейминг без лишних компромиссов.",
      badges: ["Хит продаж", "Full HD"],
      specifications: {
        cpu: "Ryzen 5 7600",
        gpu: "GeForce RTX 4060",
        ram: "32 ГБ DDR5",
        ssd: "SSD NVMe 1 ТБ",
      },
    },
    {
      id: "s-two",
      category: "Standard",
      name: "NOVA S2",
      price: 104990,
      description: "Для киберспорта, первых стримов и плавной работы.",
      badges: ["144 Hz", "Тихая"],
      specifications: {
        cpu: "Core i5-14600KF",
        gpu: "GeForce RTX 4060 Ti",
        ram: "32 ГБ DDR5",
        ssd: "SSD NVMe 1 ТБ",
      },
    },
    {
      id: "s-three",
      category: "Standard",
      name: "NOVA S3",
      price: 112990,
      description:
        "Тихая сборка для соревновательных игр и повседневной работы.",
      badges: ["144 Hz", "Тихая"],
      specifications: {
        cpu: "Ryzen 5 7600X",
        gpu: "Radeon RX 7700 XT",
        ram: "32 ГБ DDR5",
        ssd: "SSD NVMe 1 ТБ",
      },
    },
    {
      id: "s-four",
      category: "Standard",
      name: "NOVA S4",
      price: 119990,
      description: "Уверенный старт в 2K-гейминге с запасом на будущие игры.",
      badges: ["2K Ready", "DLSS 3"],
      specifications: {
        cpu: "Core i5-14600KF",
        gpu: "GeForce RTX 4070",
        ram: "32 ГБ DDR5",
        ssd: "SSD NVMe 1 ТБ",
      },
    },
    {
      id: "p-one",
      category: "Pro",
      name: "NOVA P1",
      price: 134990,
      description: "Уверенная производительность в 1440p и стриминге.",
      badges: ["1440p Gaming", "Тихая"],
      specifications: {
        cpu: "Ryzen 7 7700",
        gpu: "RTX 4070 SUPER",
        ram: "32 ГБ DDR5",
        ssd: "SSD NVMe 2 ТБ",
      },
    },
    {
      id: "p-two",
      category: "Pro",
      name: "NOVA P2",
      price: 149990,
      description: "Баланс высокой частоты кадров и аккуратного дизайна.",
      badges: ["Creator", "2K Ultra"],
      specifications: {
        cpu: "Ryzen 7 7700",
        gpu: "Radeon RX 7800 XT",
        ram: "32 ГБ DDR5",
        ssd: "SSD NVMe 2 ТБ",
      },
    },
    {
      id: "p-three",
      category: "Pro",
      name: "NOVA P3",
      price: 159990,
      description: "Высокая частота кадров в 2K и комфортный стриминг.",
      badges: ["2K Ultra", "Стриминг"],
      specifications: {
        cpu: "Ryzen 7 7800X3D",
        gpu: "GeForce RTX 4070 SUPER",
        ram: "32 ГБ DDR5",
        ssd: "SSD NVMe 2 ТБ",
      },
    },
    {
      id: "p-four",
      category: "Pro",
      name: "NOVA P4",
      price: 169990,
      description: "Для игр, записи видео и работы с графикой без ожидания.",
      badges: ["Creator", "16 ГБ VRAM"],
      specifications: {
        cpu: "Core i7-14700F",
        gpu: "Radeon RX 7800 XT",
        ram: "48 ГБ DDR5",
        ssd: "SSD NVMe 2 ТБ",
      },
    },
    {
      id: "u-one",
      category: "Ultra",
      name: "NOVA U1",
      price: 179990,
      description: "Для игр, монтажа и серьёзных творческих проектов.",
      badges: ["Creator", "VR Ready"],
      specifications: {
        cpu: "Ryzen 9 7900",
        gpu: "RTX 4070 Ti SUPER",
        ram: "64 ГБ DDR5",
        ssd: "SSD NVMe 2 ТБ",
      },
    },
    {
      id: "u-two",
      category: "Ultra",
      name: "NOVA U2",
      price: 204990,
      description: "Максимум запаса для 4K-монитора и производственных задач.",
      badges: ["4K Ready", "Liquid cooled"],
      specifications: {
        cpu: "Ryzen 9 7950X",
        gpu: "RTX 4080 SUPER",
        ram: "64 ГБ DDR5",
        ssd: "SSD NVMe 2 ТБ",
      },
    },
    {
      id: "u-three",
      category: "Ultra",
      name: "NOVA U3",
      price: 219990,
      description:
        "Премиальная 4K-система для сложных проектов и современных игр.",
      badges: ["4K Gaming", "Жидкостное охлаждение"],
      specifications: {
        cpu: "Ryzen 9 7900X",
        gpu: "RTX 4080 SUPER",
        ram: "64 ГБ DDR5",
        ssd: "SSD NVMe 2 ТБ",
      },
    },
    {
      id: "u-four",
      category: "Ultra",
      name: "NOVA U4",
      price: 239990,
      description: "Мощная платформа для 3D, монтажа и высоких настроек в 4K.",
      badges: ["3D", "4K Ready"],
      specifications: {
        cpu: "Core i9-14900KF",
        gpu: "RTX 4080 SUPER",
        ram: "64 ГБ DDR5",
        ssd: "SSD NVMe 4 ТБ",
      },
    },
    {
      id: "x-one",
      category: "Extreme",
      name: "NOVA X1",
      price: 269990,
      description: "4K-гейминг и максимальная мощность без оглядки.",
      badges: ["4K Gaming", "Premium"],
      specifications: {
        cpu: "Ryzen 7 7800X3D",
        gpu: "RTX 4080 SUPER",
        ram: "64 ГБ DDR5",
        ssd: "SSD NVMe 4 ТБ",
      },
    },
    {
      id: "x-two",
      category: "Extreme",
      name: "NOVA X2",
      price: 349990,
      description: "Флагманская станция для игр, 3D и тяжёлого рендера.",
      badges: ["Flagship", "No limits"],
      specifications: {
        cpu: "Ryzen 9 7950X3D",
        gpu: "RTX 4090",
        ram: "96 ГБ DDR5",
        ssd: "SSD NVMe 4 ТБ",
      },
    },
    {
      id: "x-three",
      category: "Extreme",
      name: "NOVA X3",
      price: 309990,
      description:
        "Флагман для 4K, VR и тяжёлых творческих задач без ограничений.",
      badges: ["VR Ready", "Flagship"],
      specifications: {
        cpu: "Ryzen 9 7950X3D",
        gpu: "RTX 4090",
        ram: "64 ГБ DDR5",
        ssd: "SSD NVMe 4 ТБ",
      },
    },
    {
      id: "x-four",
      category: "Extreme",
      name: "NOVA X4",
      price: 389990,
      description:
        "Максимальная рабочая станция для рендера, AI и игр на ультра.",
      badges: ["AI Ready", "No limits"],
      specifications: {
        cpu: "Threadripper 7960X",
        gpu: "RTX 4090",
        ram: "128 ГБ DDR5",
        ssd: "SSD NVMe 4 ТБ",
      },
    },
  ];

  async getProducts(): Promise<Product[]> {
    await new Promise((resolve) => setTimeout(resolve, 180));
    return this.#products.map((item) => ({
      ...item,
      specifications: { ...item.specifications },
      details: getDetails(item),
    }));
  }
}
