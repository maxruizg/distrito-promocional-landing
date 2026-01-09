import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import type { LinksFunction, MetaFunction } from "react-router";

import "./styles/tailwind.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const meta: MetaFunction = () => {
  return [
    { title: "Distrito Promocional | Soluciones Integrales para Artículos Promocionales" },
    {
      name: "description",
      content:
        "Plataforma integral para la gestión de catálogos, pedidos y clientes en la industria del promocional. Centraliza tu operación y potencia tus ventas.",
    },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { name: "theme-color", content: "#0a0f1a" },
    { property: "og:title", content: "Distrito Promocional | Soluciones para Promocionales" },
    {
      property: "og:description",
      content:
        "Gestiona catálogos, pedidos y clientes desde una sola plataforma. La solución más completa para distribuidores de artículos promocionales.",
    },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "es_MX" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "index, follow" },
  ];
};

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap",
  },
  { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
  { rel: "canonical", href: "https://distritopromocional.com" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <Meta />
        <Links />
      </head>
      <body className="bg-brand-dark text-gray-300 font-body antialiased">
        <Header />
        <main>{children}</main>
        <Footer />

        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary() {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Error | Distrito Promocional</title>
        <Meta />
        <Links />
      </head>
      <body className="bg-brand-dark text-gray-300 font-body min-h-screen flex items-center justify-center">
        <div className="text-center p-8">
          <h1 className="heading-display heading-lg text-gradient-primary mb-4">
            Oops!
          </h1>
          <p className="text-gray-400 mb-8">
            Algo salió mal. Por favor, intenta de nuevo.
          </p>
          <a href="/" className="btn btn-primary">
            Volver al inicio
          </a>
        </div>
        <Scripts />
      </body>
    </html>
  );
}
