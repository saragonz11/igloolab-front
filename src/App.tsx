import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import { ProductsProvider } from "./context/ProductsContext";

export default function App() {
  return (
    <ProductsProvider>
      <div className="container">
        <header className="app-header">
          <h1 className="app-title">igloolab</h1>
          <p className="app-subtitle">Gestión de Productos Médicos</p>
        </header>

        <main>
          <ProductForm />
          <ProductList />
        </main>
      </div>
    </ProductsProvider>
  );
}
