import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const features = [
  {
    id: "catalog",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: "Gestión de Catálogos",
    subtitle: "Centraliza y automatiza",
    description: "Conecta catálogos de múltiples importadores en un solo lugar. Actualización automática de inventarios, precios y especificaciones.",
    benefits: [
      "Sincronización en tiempo real con proveedores",
      "Imágenes y fichas técnicas actualizadas",
      "Gestión de inventarios unificada",
      "Nomenclatura personalizada de códigos",
    ],
  },
  {
    id: "orders",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
    title: "Gestión de Pedidos",
    subtitle: "Cotiza y vende más rápido",
    description: "Crea cotizaciones profesionales en minutos. Convierte a pedidos con un clic y da seguimiento en tiempo real.",
    benefits: [
      "Cotizaciones automáticas con plantillas",
      "Seguimiento de estatus de pedidos",
      "Comunicación directa con proveedores",
      "Historial completo de transacciones",
    ],
  },
  {
    id: "clients",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Gestión de Clientes",
    subtitle: "CRM especializado",
    description: "Mantén toda la información de tus clientes organizada. Historial de compras, preferencias y oportunidades de venta.",
    benefits: [
      "Perfiles completos de clientes",
      "Historial de cotizaciones y pedidos",
      "Segmentación y etiquetado",
      "Recordatorios y seguimiento automático",
    ],
  },
  {
    id: "products",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    title: "Gestión de Productos",
    subtitle: "Control total",
    description: "Administra tu catálogo propio con facilidad. Precios personalizados, variantes y configuraciones de impresión.",
    benefits: [
      "Precios por volumen y cliente",
      "Variantes de color y tamaño",
      "Áreas y técnicas de impresión",
      "Categorización flexible",
    ],
  },
  {
    id: "reports",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Reportes y Analítica",
    subtitle: "Decisiones informadas",
    description: "Dashboards en tiempo real con las métricas que importan. Conoce qué productos se cotizan más y quién vende más.",
    benefits: [
      "Dashboard personalizable",
      "Productos más cotizados y vendidos",
      "Rendimiento por vendedor",
      "Tráfico y conversiones web",
    ],
  },
  {
    id: "customization",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
    title: "Personalización",
    subtitle: "Tu marca, tu estilo",
    description: "Personaliza completamente tu plataforma. Colores, logos, secciones y más. SEO optimizado para tu negocio.",
    benefits: [
      "Branding completo personalizable",
      "Secciones y páginas a medida",
      "SEO y meta tags configurables",
      "Dominio propio",
    ],
  },
];

export default function Features() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [activeFeature, setActiveFeature] = useState(features[0]!.id);

  const currentFeature = features.find((f) => f.id === activeFeature)!;

  return (
    <section
      ref={containerRef}
      id="caracteristicas"
      className="relative section-padding overflow-hidden bg-[#0f172a]/50"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#f97316]/5 rounded-full blur-[150px]" />
        <div className="grid-pattern opacity-50" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <span className="badge">Módulos</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-display heading-lg text-white mb-6"
          >
            Todo lo que necesitas en{" "}
            <span className="text-gradient-primary">un solo lugar</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-lg"
          >
            Una plataforma integral diseñada específicamente para la industria
            del promocional.
          </motion.p>
        </div>

        {/* Features Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Feature Navigation - Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5"
          >
            <div className="space-y-2">
              {features.map((feature, index) => (
                <motion.button
                  key={feature.id}
                  onClick={() => setActiveFeature(feature.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-300 group ${
                    activeFeature === feature.id
                      ? "bg-gradient-to-r from-[#f97316]/20 to-transparent border-l-2 border-[#f97316]"
                      : "hover:bg-white/5"
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`icon-box transition-colors ${
                        activeFeature === feature.id
                          ? "bg-[#f97316]/20 text-[#f97316]"
                          : "text-gray-500 group-hover:text-[#f97316]"
                      }`}
                    >
                      {feature.icon}
                    </div>
                    <div>
                      <h3
                        className={`font-semibold transition-colors ${
                          activeFeature === feature.id
                            ? "text-white"
                            : "text-gray-400 group-hover:text-white"
                        }`}
                      >
                        {feature.title}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {feature.subtitle}
                      </p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Feature Details - Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="card-glass h-full"
              >
                {/* Feature Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="icon-box-lg text-[#f97316]">
                    {currentFeature.icon}
                  </div>
                  <div>
                    <h3 className="heading-sm text-white mb-1">
                      {currentFeature.title}
                    </h3>
                    <p className="text-[#f97316] font-medium">
                      {currentFeature.subtitle}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                  {currentFeature.description}
                </p>

                {/* Benefits List */}
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    Incluye
                  </h4>
                  <ul className="feature-list space-y-3">
                    {currentFeature.benefits.map((benefit, index) => (
                      <motion.li
                        key={benefit}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="flex items-center gap-3"
                      >
                        <svg
                          className="w-5 h-5 text-[#f97316] flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-gray-300">{benefit}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <a
                    href="#demo"
                    className="text-[#f97316] font-medium flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    Ver demo de este módulo
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Additional Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20"
        >
          <h3 className="text-center text-gray-400 text-sm font-medium uppercase tracking-wider mb-8">
            Funcionalidades adicionales incluidas
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { icon: "🔗", label: "Integraciones ERP" },
              { icon: "📱", label: "App móvil" },
              { icon: "💬", label: "WhatsApp Business" },
              { icon: "🛒", label: "E-commerce B2B/B2C" },
              { icon: "💳", label: "Pasarelas de pago" },
              { icon: "🎨", label: "Showroom virtual" },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-center"
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="text-sm text-gray-400">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
