import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products, categories, brands, type Product } from "~/data/products";
import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [
    { title: "Inventario | Distrito Promocional" },
    { name: "description", content: "Explora nuestro catálogo completo de artículos promocionales. Miles de productos listos para personalizar con tu marca." },
  ];
};

const colorMap: Record<string, string> = {
  "Negro": "#1a1a1a",
  "Negro Mate": "#2a2a2a",
  "Blanco": "#ffffff",
  "Azul": "#3b82f6",
  "Azul Navy": "#1e3a5f",
  "Azul Royal": "#1d4ed8",
  "Rojo": "#ef4444",
  "Verde": "#22c55e",
  "Amarillo": "#eab308",
  "Naranja": "#f97316",
  "Rosa": "#ec4899",
  "Gris": "#6b7280",
  "Gris Jaspe": "#9ca3af",
  "Gris Espacial": "#4b5563",
  "Plata": "#c0c0c0",
  "Dorado": "#d4af37",
  "Natural": "#d4b896",
  "Café": "#8b4513",
  "Bambú": "#c4a35a",
  "Transparente": "linear-gradient(45deg, #e5e5e5 25%, transparent 25%, transparent 75%, #e5e5e5 75%, #e5e5e5), linear-gradient(45deg, #e5e5e5 25%, transparent 25%, transparent 75%, #e5e5e5 75%, #e5e5e5)",
  "Multicolor": "linear-gradient(90deg, #ef4444, #f97316, #eab308, #22c55e, #3b82f6, #8b5cf6)",
  "Morado": "#8b5cf6",
};

function ProductCard({ product, onSelect }: { product: Product; onSelect: (p: Product) => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group card-solid cursor-pointer hover:border-[#f97316]"
      onClick={() => onSelect(product)}
    >
      {/* Image Placeholder */}
      <div className="relative aspect-square rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 mb-4 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-30">
          {categories.find(c => c.id === product.category)?.icon || "📦"}
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.new && (
            <span className="px-2 py-1 text-xs font-bold bg-[#f97316] text-white rounded-full">
              NUEVO
            </span>
          )}
          {product.featured && (
            <span className="px-2 py-1 text-xs font-bold bg-[#ea580c] text-white rounded-full">
              DESTACADO
            </span>
          )}
        </div>

        {/* Quick view button */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="btn btn-primary text-sm">Ver detalles</span>
        </div>
      </div>

      {/* Content */}
      <div>
        <p className="text-xs text-gray-500 mb-1">{product.sku}</p>
        <h3 className="font-semibold text-white mb-2 line-clamp-2 group-hover:text-[#f97316] transition-colors">
          {product.name}
        </h3>

        {/* Colors */}
        <div className="flex items-center gap-1 mb-3">
          {product.colors.slice(0, 5).map((color) => (
            <div
              key={color}
              className="w-4 h-4 rounded-full border border-white/20"
              style={{ background: colorMap[color] || "#666" }}
              title={color}
            />
          ))}
          {product.colors.length > 5 && (
            <span className="text-xs text-gray-500">+{product.colors.length - 5}</span>
          )}
        </div>

        {/* Price and Stock */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-bold text-[#f97316]">
              ${product.price.toFixed(2)}
            </p>
            <p className="text-xs text-gray-500">Min. {product.minQuantity} pzas</p>
          </div>
          <div className="text-right">
            <p className={`text-sm font-medium ${product.stock > 1000 ? 'text-green-500' : product.stock > 100 ? 'text-yellow-500' : 'text-red-500'}`}>
              {product.stock > 1000 ? 'En stock' : product.stock > 100 ? 'Stock limitado' : 'Últimas piezas'}
            </p>
            <p className="text-xs text-gray-500">{product.stock.toLocaleString()} disp.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const [quantity, setQuantity] = useState(product.minQuantity);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-[#0f172a] border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
          {/* Image */}
          <div className="relative aspect-square rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <span className="text-9xl opacity-30">
              {categories.find(c => c.id === product.category)?.icon || "📦"}
            </span>

            {/* Badges */}
            <div className="absolute top-4 left-4 flex gap-2">
              {product.new && (
                <span className="px-3 py-1 text-sm font-bold bg-[#f97316] text-white rounded-full">
                  NUEVO
                </span>
              )}
              {product.featured && (
                <span className="px-3 py-1 text-sm font-bold bg-[#ea580c] text-white rounded-full">
                  DESTACADO
                </span>
              )}
            </div>
          </div>

          {/* Details */}
          <div>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/20 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <p className="text-sm text-[#f97316] font-medium mb-2">{product.brand}</p>
            <h2 className="heading-md text-white mb-2">{product.name}</h2>
            <p className="text-gray-500 text-sm mb-4">SKU: {product.sku}</p>

            <p className="text-gray-300 mb-6">{product.description}</p>

            {/* Price */}
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-3xl font-bold text-[#f97316]">${product.price.toFixed(2)}</span>
              <span className="text-gray-500">MXN / pieza</span>
            </div>

            {/* Colors */}
            <div className="mb-6">
              <p className="text-sm font-medium text-gray-400 mb-2">Colores disponibles</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <div key={color} className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                    <div
                      className="w-4 h-4 rounded-full border border-white/20"
                      style={{ background: colorMap[color] || "#666" }}
                    />
                    <span className="text-sm text-gray-300">{color}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sizes if available */}
            {product.sizes && (
              <div className="mb-6">
                <p className="text-sm font-medium text-gray-400 mb-2">Tallas</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <span key={size} className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300">
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Specs */}
            <div className="grid grid-cols-2 gap-4 mb-6 p-4 rounded-xl bg-white/5">
              <div>
                <p className="text-xs text-gray-500">Material</p>
                <p className="text-sm text-white">{product.material}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Área de impresión</p>
                <p className="text-sm text-white">{product.printArea}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Métodos de impresión</p>
                <p className="text-sm text-white">{product.printMethods.join(", ")}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Cantidad mínima</p>
                <p className="text-sm text-white">{product.minQuantity} piezas</p>
              </div>
            </div>

            {/* Quantity and CTA */}
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-white/20 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(product.minQuantity, quantity - product.minQuantity))}
                  className="px-4 py-3 text-gray-400 hover:text-white transition-colors"
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(product.minQuantity, parseInt(e.target.value) || product.minQuantity))}
                  className="w-20 text-center bg-transparent text-white border-x border-white/20 py-3"
                />
                <button
                  onClick={() => setQuantity(quantity + product.minQuantity)}
                  className="px-4 py-3 text-gray-400 hover:text-white transition-colors"
                >
                  +
                </button>
              </div>
              <button className="btn btn-primary flex-1">
                Agregar a cotización
              </button>
            </div>

            {/* Total */}
            <div className="mt-4 p-4 rounded-xl bg-[#f97316]/10 border border-[#f97316]/20">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Total estimado:</span>
                <span className="text-2xl font-bold text-[#f97316]">
                  ${(product.price * quantity).toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Inventario() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "price-asc" | "price-desc" | "stock">("name");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (selectedBrand) {
      result = result.filter((p) => p.brand === selectedBrand);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "stock":
        result.sort((a, b) => b.stock - a.stock);
        break;
      default:
        result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [selectedCategory, selectedBrand, searchQuery, sortBy]);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="heading-display heading-lg text-white mb-4"
          >
            Catálogo de <span className="text-gradient-primary">Productos</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl"
          >
            Explora nuestra selección de artículos promocionales. Todos listos para personalizar con tu marca.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:w-72 flex-shrink-0"
          >
            <div className="sticky top-24 space-y-6">
              {/* Search */}
              <div>
                <label className="text-sm font-medium text-gray-400 mb-2 block">Buscar</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Nombre, SKU, descripción..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="form-input pl-10"
                  />
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              {/* Categories */}
              <div>
                <label className="text-sm font-medium text-gray-400 mb-3 block">Categorías</label>
                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      !selectedCategory ? "bg-[#f97316]/20 text-[#f97316]" : "text-gray-400 hover:bg-white/5"
                    }`}
                  >
                    Todas ({products.length})
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center gap-3 ${
                        selectedCategory === cat.id ? "bg-[#f97316]/20 text-[#f97316]" : "text-gray-400 hover:bg-white/5"
                      }`}
                    >
                      <span>{cat.icon}</span>
                      <span className="flex-1">{cat.name}</span>
                      <span className="text-xs opacity-60">
                        {products.filter((p) => p.category === cat.id).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div>
                <label className="text-sm font-medium text-gray-400 mb-3 block">Marcas</label>
                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedBrand(null)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      !selectedBrand ? "bg-[#f97316]/20 text-[#f97316]" : "text-gray-400 hover:bg-white/5"
                    }`}
                  >
                    Todas las marcas
                  </button>
                  {brands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedBrand === brand ? "bg-[#f97316]/20 text-[#f97316]" : "text-gray-400 hover:bg-white/5"
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {(selectedCategory || selectedBrand || searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setSelectedBrand(null);
                    setSearchQuery("");
                  }}
                  className="w-full btn btn-outline text-sm"
                >
                  Limpiar filtros
                </button>
              )}
            </div>
          </motion.aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 p-4 rounded-xl bg-white/5"
            >
              <p className="text-gray-400">
                <span className="text-white font-semibold">{filteredProducts.length}</span> productos encontrados
              </p>
              <div className="flex items-center gap-4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="form-input py-2 px-3 text-sm min-w-[180px]"
                >
                  <option value="name">Ordenar: Nombre A-Z</option>
                  <option value="price-asc">Precio: Menor a Mayor</option>
                  <option value="price-desc">Precio: Mayor a Menor</option>
                  <option value="stock">Mayor Stock</option>
                </select>
                <div className="flex border border-white/20 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 ${viewMode === "grid" ? "bg-[#f97316] text-white" : "text-gray-400 hover:bg-white/10"}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 ${viewMode === "list" ? "bg-[#f97316] text-white" : "text-gray-400 hover:bg-white/10"}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Products */}
            <AnimatePresence mode="popLayout">
              {filteredProducts.length > 0 ? (
                <motion.div
                  className={
                    viewMode === "grid"
                      ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                      : "space-y-4"
                  }
                >
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelect={setSelectedProduct}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    No se encontraron productos
                  </h3>
                  <p className="text-gray-400">
                    Intenta con otros filtros o términos de búsqueda.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
