
import { createContext, useContext, useEffect, useState } from "react";
import { Product, ProductCreate } from "../types";
import { listProducts, createProduct, deleteProduct } from "../api";

type Ctx = {
  products: Product[];
  add: (p: ProductCreate) => Promise<void>;
  remove: (id: number) => Promise<void>;
  loading: boolean;
  error: string | null;
};

const ProductsCtx = createContext<Ctx | null>(null);
export function useProducts() {
  const v = useContext(ProductsCtx);
  if (!v) throw new Error("ProductsProvider missing");
  return v;
}

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await listProducts();
        setProducts(data);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function add(p: ProductCreate) {
    const created = await createProduct(p);
    setProducts((prev) => [created, ...prev]);
  }
  async function remove(id: number) {
    await deleteProduct(id);
    setProducts((prev) => prev.filter((x) => x.id !== id));
  }

  return (
    <ProductsCtx.Provider value={{ products, add, remove, loading, error }}>
      {children}
    </ProductsCtx.Provider>
  );
}
