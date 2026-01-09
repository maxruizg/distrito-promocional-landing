import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),
  route("inventario", "routes/inventario.tsx"),
  route("showroom", "routes/showroom.tsx"),
] satisfies RouteConfig;
