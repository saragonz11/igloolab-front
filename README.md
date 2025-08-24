
# Gestión de Productos — Frontend (React + TypeScript + Vite)

Interfaz web para crear, listar y eliminar productos. Se conecta a la API del backend (Express + TypeORM).

---

## 🚀 ¿Qué hace?
- **Crear** productos (nombre, descripción, precio).
- **Listar** productos existentes (ordenados DESC por `id`).
- **Eliminar** productos.
- Estado global con **Context API** (`ProductsContext`). Íconos con **lucide-react**. Estilos en `src/index.css`.

---

## 🔌 Conexión con el backend
Este frontend espera que el backend exponga la API bajo el prefijo `/api`:

- `GET    /api/products` → devuelve `Product[]`
- `POST   /api/products` → crea un `Product`
- `DELETE /api/products/:id` → elimina por id

**Tipo esperado por el front:**
```ts
type Product = { id: number; name: string; description: string; price: number }
type ProductCreate = Omit<Product, "id">
```
> Nota: el backend almacena `price` como `DECIMAL(10,2)` en BD, pero responde **number** en JSON (normalizado en el propio backend).

---

## ⚙️ Configuración

### Variables de entorno
Crear un archivo `.env` (o `.env.local`) en la raíz del **frontend**:

```env
# URL base del backend (sin barra final)
VITE_API_URL=http://localhost:3000/api
```

> Si no la definís, el front usará por defecto `http://localhost:3000/api` (ver `src/api.ts`).  
> Asegurate de que el backend permita CORS para este origen (por ejemplo `CORS_ORIGIN=http://localhost:5173`).

### Requisitos
- **Node.js 18+ (ideal 20.x)**
- **npm** (o pnpm/yarn)

---

## ▶️ Ejecución en desarrollo

```bash
npm install
npm run dev
```
Abrí `http://localhost:5173`.

### Scripts disponibles
- `npm run dev` — Vite en modo desarrollo
- `npm run build` — compila TypeScript y empaqueta
- `npm run preview` — sirve la build en el puerto 5173

---

## 🧱 Arquitectura rápida

```
/ (raíz)
├─ index.html
├─ package.json
├─ tsconfig.json
├─ vite.config.ts             # Vite + React; server.port = 5173
└─ src/
   ├─ api.ts                  # llamadas REST usando VITE_API_URL
   ├─ App.tsx
   ├─ index.css
   ├─ main.tsx
   ├─ types.ts                # tipos Product / ProductCreate
   ├─ components/
   │  ├─ ProductForm.tsx
   │  └─ ProductList.tsx
   └─ context/
      └─ ProductsContext.tsx  # carga inicial, add, remove
```

**Flujo de datos:**  
`ProductForm` → `add()` → `api.createProduct()` → API → actualiza contexto → `ProductList` re-renderiza.

---

## 🧪 Pruebas rápidas (con backend corriendo)
**Crear producto** desde UI: completar formulario y enviar.  
**Eliminar**: botón *Eliminar* en cada fila.  
**Errores comunes**:  
- CORS bloqueado → revisá `CORS_ORIGIN` en backend.  
- 400 validación (`POST`) → backend usa **Zod**, revisá campos.  
- 500/Conexión rechazada → confirmá `VITE_API_URL` y que la API está en pie.

---

## 🧯 Troubleshooting
- **No carga el listado** → chequeá consola del navegador y la red (tab Network). Asegurate de que `GET /api/products` responda 200.  
- **Precio con coma/decimal** → el form envía número; backend formatea a 2 decimales. Usá `.` como separador decimal.  
- **Cambiar puerto del front** → editar `vite.config.ts` (`server.port`).

---

## 📦 Deploy
1. Configurá `VITE_API_URL` al dominio real del backend (ej: `https://api.midominio.com/api`).
2. `npm run build`
3. Serví el contenido de `dist/` (Vercel, Netlify, Nginx, S3+CloudFront, etc.).

> Si ves CORS en producción, asegurate de **permitir el dominio del front** en `CORS_ORIGIN` del backend (o lista separada de orígenes).

---

## 📝 Notas
- `bootstrap` figura como dependencia, pero la UI usa `index.css`. Si no lo necesitás, podés removerlo del `package.json`.  
- El título y estilos incluyen branding de muestra (`igloolab`), ajustalo a tu proyecto.
