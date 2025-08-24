
import { Product, ProductCreate } from "./types";
const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

export async function listProducts(): Promise<Product[]> {
  const r = await fetch(`${BASE}/products`);
  if (!r.ok) throw new Error("Error listando productos");
  return r.json();
}
export async function createProduct(data: ProductCreate): Promise<Product> {
  const r = await fetch(`${BASE}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!r.ok) throw new Error("Error creando producto");
  return r.json();
}
export async function deleteProduct(id: number): Promise<void> {
  const r = await fetch(`${BASE}/products/${id}`, { method: "DELETE" });
  if (!r.ok) throw new Error("Error eliminando producto");
}
