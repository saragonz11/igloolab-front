import { useState } from "react";
import { useProducts } from "../context/ProductsContext";
import {
  ClipboardList,
  Stethoscope,
  Trash2,
  Loader2,
  Package,
} from "lucide-react";

export default function ProductList() {
  const { products, remove, loading, error } = useProducts();
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = async (id: number) => {
    if (
      window.confirm("¿Estás seguro de que quieres eliminar este producto?")
    ) {
      setDeletingId(id);
      try {
        await remove(id);
      } finally {
        setDeletingId(null);
      }
    }
  };

  if (loading) return <div className="loading">Cargando productos...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!products.length)
    return (
      <div className="card empty-state">
        <Package className="empty-icon" />
        <h3>No hay productos</h3>
        <p>Agrega tu primer producto usando el formulario de arriba.</p>
      </div>
    );

  return (
    <div className="card">
      <h2>
        <ClipboardList className="icon" />
        Lista de Productos ({products.length})
      </h2>
      <ul className="list">
        {products.map((p) => (
          <li key={p.id} className="list-item">
            <div className="item-info">
              <p className="item-title">
                <Stethoscope className="icon" />
                {p.name}
              </p>
              <p className="item-desc">{p.description}</p>
            </div>
            <div className="item-actions">
              <span className="item-price">${p.price.toFixed(2)}</span>
              <button
                onClick={() => handleDelete(p.id)}
                className="btn btn-danger"
                disabled={deletingId === p.id}
              >
                {deletingId === p.id ? (
                  <>
                    <Loader2 className="loading-spinner" />
                    Eliminando...
                  </>
                ) : (
                  <>
                    <Trash2 className="icon" />
                    Eliminar
                  </>
                )}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
