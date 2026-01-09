import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const plans = [
  {
    id: "demo",
    name: "Demo",
    description: "Prueba la plataforma sin compromiso",
    monthlyPrice: 0,
    annualPrice: 0,
    setupFee: 0,
    features: [
      "Acceso completo por 14 días",
      "Catálogo de muestra",
      "Hasta 50 productos",
      "1 usuario",
      "Soporte por correo",
    ],
    cta: "Comenzar gratis",
    highlighted: false,
  },
  {
    id: "basic",
    name: "Básico",
    description: "Ideal para empezar a digitalizar tu negocio",
    monthlyPrice: 599,
    annualPrice: 6500,
    setupFee: 3800,
    features: [
      "Hasta 5,000 productos",
      "3 usuarios incluidos",
      "1 conexión con proveedor",
      "Gestión de catálogos",
      "Cotizaciones ilimitadas",
      "Soporte por correo y chat",
    ],
    cta: "Seleccionar plan",
    highlighted: false,
  },
  {
    id: "standard",
    name: "Estándar",
    description: "La opción más popular para crecer",
    monthlyPrice: 799,
    annualPrice: 8700,
    setupFee: 4800,
    features: [
      "Hasta 15,000 productos",
      "10 usuarios incluidos",
      "3 conexiones con proveedores",
      "Todo lo del plan Básico",
      "CRM integrado",
      "Reportes avanzados",
      "Soporte prioritario",
    ],
    cta: "Seleccionar plan",
    highlighted: true,
    badge: "Más popular",
  },
  {
    id: "premium",
    name: "Premium",
    description: "Para operaciones de alto volumen",
    monthlyPrice: 999,
    annualPrice: 10800,
    setupFee: 5800,
    features: [
      "Productos ilimitados",
      "Usuarios ilimitados",
      "5 conexiones con proveedores",
      "Todo lo del plan Estándar",
      "API acceso completo",
      "Showroom virtual",
      "Gerente de cuenta dedicado",
      "SLA garantizado",
    ],
    cta: "Seleccionar plan",
    highlighted: false,
  },
];

const addons = [
  {
    name: "Conexión adicional con proveedor",
    price: "$1,200 único + $100/mes",
  },
  {
    name: "Licencia Virtual Cavi",
    price: "$100/mes",
  },
  {
    name: "Usuario adicional",
    price: "$50/mes",
  },
];

export default function Pricing() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section
      ref={containerRef}
      id="planes"
      className="relative section-padding overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f97316]/20 to-transparent" />
        <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-[#ea580c]/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-[#f97316]/10 rounded-full blur-[150px]" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <span className="badge">Planes y precios</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-display heading-lg text-white mb-6"
          >
            Elige el plan perfecto para{" "}
            <span className="text-gradient-primary">tu negocio</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-lg"
          >
            Sin letras pequeñas. Sin costos ocultos. Cancela cuando quieras.
          </motion.p>
        </div>

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <span
            className={`text-sm font-medium transition-colors ${
              !isAnnual ? "text-white" : "text-gray-500"
            }`}
          >
            Mensual
          </span>
          <button
            type="button"
            onClick={() => setIsAnnual(!isAnnual)}
            className={`relative w-14 h-8 rounded-full transition-colors ${
              isAnnual ? "bg-[#f97316]" : "bg-gray-700"
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                isAnnual ? "translate-x-6" : ""
              }`}
            />
          </button>
          <span
            className={`text-sm font-medium transition-colors ${
              isAnnual ? "text-white" : "text-gray-500"
            }`}
          >
            Anual
            <span className="ml-2 text-[#f97316] text-xs font-semibold">
              Ahorra 10%
            </span>
          </span>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className={`card-pricing relative ${
                plan.highlighted ? "featured" : ""
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="badge badge-accent text-xs">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-6">
                <h3 className="text-xl font-display font-semibold text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-500 text-sm">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                {plan.monthlyPrice === 0 ? (
                  <div className="flex items-baseline gap-1">
                    <span className="stat-number text-gradient-primary">
                      Gratis
                    </span>
                  </div>
                ) : (
                  <>
                    <div className="flex items-baseline gap-1">
                      <span className="stat-number text-white">
                        ${isAnnual
                          ? Math.round(plan.annualPrice / 12).toLocaleString()
                          : plan.monthlyPrice.toLocaleString()}
                      </span>
                      <span className="text-gray-500">/mes</span>
                    </div>
                    {isAnnual && (
                      <p className="text-sm text-gray-500 mt-1">
                        ${plan.annualPrice.toLocaleString()} MXN/año
                      </p>
                    )}
                    {plan.setupFee > 0 && (
                      <p className="text-xs text-gray-600 mt-2">
                        + ${plan.setupFee.toLocaleString()} MXN de implementación
                      </p>
                    )}
                  </>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-gray-400"
                  >
                    <svg
                      className="w-5 h-5 text-[#f97316] flex-shrink-0 mt-0.5"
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

              {/* CTA */}
              <a
                href="#contacto"
                className={`btn w-full justify-center ${
                  plan.highlighted ? "btn-primary" : "btn-secondary"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Addons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <h3 className="text-center text-gray-400 text-sm font-medium uppercase tracking-wider mb-6">
            Complementos disponibles
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {addons.map((addon) => (
              <div
                key={addon.name}
                className="flex items-center gap-3 px-5 py-3 rounded-full bg-white/5 border border-white/10"
              >
                <span className="text-sm text-gray-300">{addon.name}</span>
                <span className="text-sm font-semibold text-[#f97316]">
                  {addon.price}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="text-center text-gray-600 text-sm mt-8"
        >
          * Todos los precios en MXN + 16% IVA
        </motion.p>

        {/* Enterprise CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="card-glass max-w-2xl mx-auto text-center">
            <h3 className="heading-sm text-white mb-3">
              ¿Necesitas algo a la medida?
            </h3>
            <p className="text-gray-400 mb-6">
              Contamos con soluciones enterprise para grandes operaciones.
              Hablemos sobre tus necesidades específicas.
            </p>
            <a href="#contacto" className="btn btn-outline">
              Contactar ventas
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
