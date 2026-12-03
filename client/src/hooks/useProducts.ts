import { useEffect, useMemo, useState } from "react";
import {
  ProductService,
  type Category,
  type Product,
} from "../services/ProductService";
const service = new ProductService();
export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]),
    [activeCategory, setActiveCategory] = useState<Category>("Standard"),
    [loading, setLoading] = useState(true),
    [error, setError] = useState("");
  useEffect(() => {
    let alive = true;
    service
      .getProducts()
      .then((items) => alive && setProducts(items))
      .catch(() => alive && setError("Не удалось загрузить каталог."))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);
  const filteredProducts = useMemo(
    () => products.filter((product) => product.category === activeCategory),
    [products, activeCategory],
  );
  return {
    products: filteredProducts,
    allProducts: products,
    activeCategory,
    setActiveCategory,
    loading,
    error,
  };
}
