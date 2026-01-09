import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products, categories, type Product } from "~/data/products";
import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [
    { title: "Showroom Virtual | Distrito Promocional" },
    { name: "description", content: "Visualiza tu logo en nuestros productos promocionales. Experiencia interactiva para ver cómo lucirá tu marca." },
  ];
};

const showcaseProducts = products.filter(p =>
  ["prod-008", "prod-009", "prod-010", "prod-011", "prod-012", "prod-014", "prod-015", "prod-017"].includes(p.id)
);

interface LogoPosition {
  x: number;
  y: number;
  scale: number;
  rotation: number;
}

function ProductShowcase({
  product,
  logoUrl,
  selectedColor,
  logoPosition
}: {
  product: Product;
  logoUrl: string | null;
  selectedColor: string;
  logoPosition: LogoPosition;
}) {
  const colorBg: Record<string, string> = {
    "Negro": "#1a1a1a",
    "Negro Mate": "#2a2a2a",
    "Blanco": "#f5f5f5",
    "Azul": "#3b82f6",
    "Azul Navy": "#1e3a5f",
    "Rojo": "#ef4444",
    "Verde": "#22c55e",
    "Gris": "#6b7280",
    "Natural": "#d4b896",
    "Rosa": "#ec4899",
  };

  const bgColor = colorBg[selectedColor] || "#333";

  return (
    <div className="relative aspect-square rounded-2xl overflow-hidden">
      {/* Product Background */}
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{ backgroundColor: bgColor }}
      />

      {/* Grid pattern for depth */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}
      />

      {/* Product Icon/Shape */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-[12rem] opacity-20 select-none">
          {categories.find(c => c.id === product.category)?.icon}
        </div>
      </div>

      {/* Print Area Indicator */}
      <div
        className="absolute border-2 border-dashed border-[#f97316]/50 rounded-lg flex items-center justify-center"
        style={{
          left: '25%',
          top: '30%',
          width: '50%',
          height: '40%',
        }}
      >
        {!logoUrl && (
          <span className="text-[#f97316]/70 text-sm font-medium text-center px-4">
            Área de impresión<br/>
            {product.printArea}
          </span>
        )}

        {/* Logo Preview */}
        {logoUrl && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex items-center justify-center p-4"
          >
            <img
              src={logoUrl}
              alt="Tu logo"
              className="max-w-full max-h-full object-contain drop-shadow-lg"
              style={{
                transform: `translate(${logoPosition.x}px, ${logoPosition.y}px) scale(${logoPosition.scale}) rotate(${logoPosition.rotation}deg)`,
              }}
            />
          </motion.div>
        )}
      </div>

      {/* Shine effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}

export default function Showroom() {
  const [selectedProduct, setSelectedProduct] = useState<Product>(showcaseProducts[0]!);
  const [selectedColor, setSelectedColor] = useState(showcaseProducts[0]!.colors[0]!);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [logoPosition, setLogoPosition] = useState<LogoPosition>({
    x: 0,
    y: 0,
    scale: 1,
    rotation: 0,
  });
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setLogoUrl(url);
      setLogoPosition({ x: 0, y: 0, scale: 1, rotation: 0 });
    }
  };

  const handleProductChange = (product: Product) => {
    setSelectedProduct(product);
    setSelectedColor(product.colors[0]!);
  };

  const colorMap: Record<string, string> = {
    "Negro": "#1a1a1a",
    "Negro Mate": "#2a2a2a",
    "Blanco": "#ffffff",
    "Azul": "#3b82f6",
    "Azul Navy": "#1e3a5f",
    "Rojo": "#ef4444",
    "Verde": "#22c55e",
    "Gris": "#6b7280",
    "Natural": "#d4b896",
    "Rosa": "#ec4899",
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 badge mb-4"
          >
            <span className="w-2 h-2 bg-[#f97316] rounded-full animate-pulse" />
            Experiencia Interactiva
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="heading-display heading-lg text-white mb-4"
          >
            Showroom <span className="text-gradient-primary">Virtual</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Sube tu logo y visualiza cómo lucirá en nuestros productos.
            Experimenta con colores y posiciones antes de ordenar.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Preview */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="card-glass p-6">
              {/* Main Preview */}
              <ProductShowcase
                product={selectedProduct}
                logoUrl={logoUrl}
                selectedColor={selectedColor}
                logoPosition={logoPosition}
              />

              {/* Product Info */}
              <div className="mt-6 flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-white">{selectedProduct.name}</h3>
                  <p className="text-gray-400 text-sm">{selectedProduct.sku}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-[#f97316]">${selectedProduct.price.toFixed(2)}</p>
                  <p className="text-gray-500 text-sm">por pieza</p>
                </div>
              </div>

              {/* Color Selection */}
              <div className="mt-6">
                <p className="text-sm font-medium text-gray-400 mb-3">Color del producto</p>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        selectedColor === color
                          ? "border-[#f97316] scale-110"
                          : "border-transparent hover:border-white/30"
                      }`}
                      style={{ backgroundColor: colorMap[color] || "#666" }}
                      title={color}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">Seleccionado: {selectedColor}</p>
              </div>
            </div>
          </motion.div>

          {/* Controls Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {/* Logo Upload */}
            <div className="card-glass p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#f97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Tu Logo
              </h3>

              {logoUrl ? (
                <div className="space-y-4">
                  <div className="relative aspect-video rounded-xl bg-white/5 border border-white/10 flex items-center justify-center p-4">
                    <img src={logoUrl} alt="Logo subido" className="max-h-full max-w-full object-contain" />
                    <button
                      onClick={() => {
                        setLogoUrl(null);
                        if (fileInputRef.current) fileInputRef.current.value = "";
                      }}
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center hover:bg-red-500/30 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {/* Position Controls */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-gray-500 block mb-1">Tamaño</label>
                      <input
                        type="range"
                        min="0.5"
                        max="2"
                        step="0.1"
                        value={logoPosition.scale}
                        onChange={(e) => setLogoPosition({ ...logoPosition, scale: parseFloat(e.target.value) })}
                        className="w-full accent-[#f97316]"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 block mb-1">Rotación</label>
                      <input
                        type="range"
                        min="-180"
                        max="180"
                        step="5"
                        value={logoPosition.rotation}
                        onChange={(e) => setLogoPosition({ ...logoPosition, rotation: parseFloat(e.target.value) })}
                        className="w-full accent-[#f97316]"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => setLogoPosition({ x: 0, y: 0, scale: 1, rotation: 0 })}
                    className="btn btn-outline w-full text-sm"
                  >
                    Restablecer posición
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-[#f97316]/30 rounded-xl p-8 text-center cursor-pointer hover:border-[#f97316]/50 hover:bg-[#f97316]/5 transition-all"
                >
                  <svg className="w-12 h-12 mx-auto mb-4 text-[#f97316]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="text-white font-medium mb-1">Arrastra tu logo aquí</p>
                  <p className="text-gray-500 text-sm">o haz clic para seleccionar</p>
                  <p className="text-gray-600 text-xs mt-2">PNG, JPG, SVG (máx. 5MB)</p>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {/* Product Selection */}
            <div className="card-glass p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#f97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                Selecciona un producto
              </h3>

              <div className="grid grid-cols-4 gap-3">
                {showcaseProducts.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => handleProductChange(product)}
                    className={`aspect-square rounded-xl flex items-center justify-center text-3xl transition-all ${
                      selectedProduct.id === product.id
                        ? "bg-[#f97316]/20 border-2 border-[#f97316]"
                        : "bg-white/5 border border-white/10 hover:border-[#f97316]/50"
                    }`}
                    title={product.name}
                  >
                    {categories.find(c => c.id === product.category)?.icon}
                  </button>
                ))}
              </div>

              <p className="text-xs text-gray-500 mt-3 text-center">
                {selectedProduct.name}
              </p>
            </div>

            {/* Actions */}
            <div className="card-glass p-6 space-y-4">
              <button
                onClick={() => setShareModalOpen(true)}
                disabled={!logoUrl}
                className="btn btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Compartir diseño
              </button>

              <button className="btn btn-secondary w-full justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Descargar mockup
              </button>

              <button className="btn btn-outline w-full justify-center">
                Solicitar cotización
              </button>
            </div>

            {/* Tips */}
            <div className="p-4 rounded-xl bg-[#f97316]/10 border border-[#f97316]/20">
              <div className="flex gap-3">
                <svg className="w-5 h-5 text-[#f97316] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm text-white font-medium">Consejo</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Para mejores resultados, sube tu logo en formato PNG con fondo transparente.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* More Products Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-20"
        >
          <h2 className="heading-md text-white text-center mb-8">
            Más productos para <span className="text-gradient-primary">visualizar</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {products.slice(0, 12).map((product) => (
              <button
                key={product.id}
                onClick={() => {
                  handleProductChange(product);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`group card-solid p-4 text-center hover:border-[#f97316] transition-all ${
                  selectedProduct.id === product.id ? "border-[#f97316]" : ""
                }`}
              >
                <div className="text-4xl mb-3">
                  {categories.find(c => c.id === product.category)?.icon}
                </div>
                <p className="text-sm text-white group-hover:text-[#f97316] transition-colors line-clamp-2">
                  {product.name}
                </p>
                <p className="text-xs text-gray-500 mt-1">${product.price.toFixed(2)}</p>
              </button>
            ))}
          </div>

          <div className="text-center mt-8">
            <a href="/inventario" className="btn btn-secondary">
              Ver catálogo completo
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Share Modal */}
      <AnimatePresence>
        {shareModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShareModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#0f172a] border border-white/10 rounded-2xl p-8 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#f97316]/20 flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#f97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Compartir diseño</h3>
                <p className="text-gray-400 text-sm">
                  Comparte este diseño con tu equipo o clientes
                </p>
              </div>

              <div className="space-y-3">
                <button className="w-full p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-4 hover:border-[#f97316]/50 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <span className="text-white">Enviar por correo</span>
                </button>

                <button className="w-full p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-4 hover:border-[#f97316]/50 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <span className="text-white">Compartir por WhatsApp</span>
                </button>

                <button className="w-full p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-4 hover:border-[#f97316]/50 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-gray-500/20 flex items-center justify-center text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-white">Copiar enlace</span>
                </button>
              </div>

              <button
                onClick={() => setShareModalOpen(false)}
                className="w-full mt-6 btn btn-outline"
              >
                Cerrar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
