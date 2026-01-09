import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    id: "showroom",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Showroom Virtual",
    subtitle: "Visualización en 3D",
    description:
      "Permite a tus clientes visualizar su logo en los productos antes de comprar. Experiencia inmersiva que aumenta las conversiones.",
    features: [
      "Visualización de logos en productos",
      "Múltiples ángulos y vistas",
      "Compartir por enlace",
      "Integración en tu sitio web",
    ],
    gradient: "from-[#ea580c] to-[#c2410c]",
    glowColor: "rgba(139, 92, 246, 0.2)",
  },
  {
    id: "punchout",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Catálogos Punchout",
    subtitle: "Integración con ERPs",
    description:
      "Conecta tu catálogo directamente con los sistemas de compras de tus clientes corporativos. Compatible con SAP, Oracle, Coupa y más.",
    features: [
      "Integración con SAP Ariba",
      "Soporte para Oracle y Coupa",
      "Sincronización de pedidos",
      "Flujos de aprobación automáticos",
    ],
    gradient: "from-[#f97316] to-[#fb923c]",
    glowColor: "rgba(14, 165, 233, 0.2)",
  },
  {
    id: "api",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: "APIs y Webservices",
    subtitle: "Conectividad total",
    description:
      "Desarrollo de integraciones personalizadas. Conecta tus sistemas existentes con nuestra plataforma en tiempo real.",
    features: [
      "API REST documentada",
      "Webhooks en tiempo real",
      "Conexión con sistemas propios",
      "Desarrollo a medida",
    ],
    gradient: "from-[#10b981] to-[#059669]",
    glowColor: "rgba(16, 185, 129, 0.2)",
  },
];

const integrations = [
  { name: "SAP", logo: "SAP" },
  { name: "Oracle", logo: "Oracle" },
  { name: "Coupa", logo: "Coupa" },
  { name: "Salesforce", logo: "Salesforce" },
  { name: "HubSpot", logo: "HubSpot" },
  { name: "Shopify", logo: "Shopify" },
  { name: "WooCommerce", logo: "WC" },
  { name: "Excel", logo: "Excel" },
];

export default function Services() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={containerRef}
      id="servicios"
      className="relative section-padding overflow-hidden bg-[#0f172a]/50"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="grid-pattern opacity-30" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f97316]/20 to-transparent" />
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
            <span className="badge">Servicios complementarios</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-display heading-lg text-white mb-6"
          >
            Potencia tu plataforma con{" "}
            <span className="text-gradient-primary">servicios avanzados</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-lg"
          >
            Soluciones especializadas para llevar tu operación al siguiente
            nivel.
          </motion.p>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group relative"
            >
              <div className="card-feature h-full flex flex-col">
                {/* Glow effect on hover */}
                <div
                  className="absolute -inset-px rounded-[1.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"
                  style={{ background: service.glowColor }}
                />

                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br ${service.gradient} text-white`}
                >
                  {service.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#f97316] mb-2">
                    {service.subtitle}
                  </p>
                  <h3 className="heading-sm text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-gray-400"
                      >
                        <svg
                          className="w-4 h-4 text-[#f97316] flex-shrink-0"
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
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <a
                    href="#contacto"
                    className="text-white font-medium flex items-center gap-2 hover:gap-3 transition-all group-hover:text-[#f97316]"
                  >
                    Conocer más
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
              </div>
            </motion.div>
          ))}
        </div>

        {/* Integrations */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-24"
        >
          <h3 className="text-center text-gray-400 text-sm font-medium uppercase tracking-wider mb-10">
            Conectamos con tus herramientas favoritas
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {integrations.map((integration, index) => (
              <motion.div
                key={integration.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
                className="group px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#f97316]/30 transition-all hover:bg-white/10"
              >
                <span className="text-lg font-bold text-gray-500 group-hover:text-white transition-colors">
                  {integration.logo}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Data Sources Info */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20"
        >
          <div className="card-glass max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="heading-sm text-white mb-4">
                  Múltiples fuentes de datos
                </h3>
                <p className="text-gray-400 mb-6">
                  Conectamos con cualquier fuente de información para mantener
                  tu catálogo siempre actualizado.
                </p>
                <ul className="space-y-3">
                  {[
                    "Sistemas ERP empresariales",
                    "Archivos Excel y CSV",
                    "Bases de datos SQL",
                    "APIs y Webservices",
                    "Conexiones FTP/SFTP",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-gray-300"
                    >
                      <svg
                        className="w-5 h-5 text-[#f97316]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-[#f97316]/20 to-[#ea580c]/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-[#f97316]/20 flex items-center justify-center">
                      <svg
                        className="w-10 h-10 text-[#f97316]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
                        />
                      </svg>
                    </div>
                    <p className="text-white font-semibold">
                      Sincronización en tiempo real
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      Datos siempre actualizados
                    </p>
                  </div>
                </div>
                {/* Floating elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4 w-12 h-12 rounded-xl bg-[#10b981]/20 flex items-center justify-center"
                >
                  <span className="text-xl">📊</span>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -bottom-4 -left-4 w-12 h-12 rounded-xl bg-[#ea580c]/20 flex items-center justify-center"
                >
                  <span className="text-xl">🔗</span>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
