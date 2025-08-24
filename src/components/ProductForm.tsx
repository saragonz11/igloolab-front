import { useState } from "react";
import { useProducts } from "../context/ProductsContext";
import { Plus, Save, Loader2 } from "lucide-react";

export default function ProductForm() {
  const { add } = useProducts();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const priceNum = Number(price);
    if (!name || !description || !price || !(priceNum > 0)) {
      setError("Completa todos los campos con valores válidos.");
      return;
    }
    setSubmitting(true);
    try {
      await add({ name, description, price: priceNum });
      setName("");
      setDescription("");
      setPrice("");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="card" onSubmit={onSubmit}>
      <h2>
        <Plus className="icon" />
        Agregar Producto
      </h2>

      <div className="form-group">
        <label htmlFor="product-name">Nombre del Producto</label>
        <input
          id="product-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ej. Termómetro Digital"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="product-description">Descripción</label>
        <textarea
          id="product-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe las características del producto..."
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="product-price">Precio ($)</label>
        <input
          id="product-price"
          type="number"
          step="0.01"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="0.00"
          required
        />
      </div>

      {error && <div className="error">{error}</div>}

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 className="loading-spinner" />
            Guardando...
          </>
        ) : (
          <>
            <Save className="icon" />
            Agregar Producto
          </>
        )}
      </button>
    </form>
  );
}
